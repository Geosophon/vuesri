<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, nextTick, onBeforeUnmount, shallowReactive, shallowRef } from 'vue'
import { VaMediaLayer, __VaMediaLayer } from '@vuesri-core/components/media-layer'
import { ExtentAndRotationGeoreference, ImageElement, LocalMediaElementSource } from '@vuesri-core/arcgis/4.24'
import { useView } from '@vuesri-core/composables'
import { Extent, Handles, webMercatorUtils } from '@vuesri-core/arcgis'
import { RequestTileParams, RequestTileResponse, MediaTile, LoadEvent } from './types'
import { compareArray } from '@vunk/core/shared/utils-array'
import { throttle } from 'lodash-es'
import { fetchMediaTile } from './api'
import { loadImage } from './utils'
import Capabilities from './capabilities.vue'

export default defineComponent({
  name: 'VaMediaTileLayer',
  components: {
    VaMediaLayer,
    Capabilities,
  },
  props,
  emits,
  setup (props, { emit }) {
    const view = useView() as __esri.SceneView | __esri.MapView
    const uuid = Math.random().toString(36).substring(2, 9)
    const source = new LocalMediaElementSource({
      elements: [],
    })
    const layerRef = shallowRef<__esri.MediaLayer>()
    const layerLoad: __VaMediaLayer.OnLoad = (e) => {
      e.layer.when(() => {
        layerRef.value = e.layer
      })
      nextTick(() => { // 确保插件已经加载
        emit('load', e as LoadEvent)
      })
    }


    /* query */
    const handles = new Handles()
    const currentQuery = shallowReactive({
      SERVICE: 'ZZTS',
    } as RequestTileParams)
    const setCurrentQuery = () => {
      currentQuery.LAYER = props.layerName
      currentQuery.SCALE = view.scale

      let extent4326 = view.extent
      if (
        view.extent.spatialReference.wkid === 102100
      || view.extent.spatialReference.wkid === 3857
      ) {
        extent4326 = webMercatorUtils.webMercatorToGeographic(view.extent) as __esri.Extent
      }
      const extent = extent4326

      currentQuery.BBOX = new Extent({
        xmin: extent.xmin,
        ymin: extent.ymin,
        xmax: extent.xmax,
        ymax: extent.ymax,
        spatialReference: {
          wkid: 4326,
        },
      })

      currentQuery.HEIGHT = view.height
      currentQuery.WIDTH = view.width
    }
    const stationaryWath = view.watch('stationary', (v) => {
      if (v) {
        refresh()
      }
    })
    handles.add(stationaryWath)
  
    // 监听地图拖拽事件
    const throttleRefresh = throttle(refresh, 800)
    const dragOn = view.on('drag', () => {
      throttleRefresh()
    })
    handles.add(dragOn)
    onBeforeUnmount(() => {
      handles.removeAll()
    })
    /* end of query */

    /* cache */
    const currentSource = shallowReactive({
      zoom: 0,
    })
    function addManyWithRetry (
      elements: __esri.MediaElement[],
      zoom: number
    ) {
      source.elements.addMany(elements)
    }
    /* end of cache */

    function refresh () {
      setCurrentQuery()
      read()
    }

    function read () {
      if (!props.url) return
      return fetchMediaTile(
        props.url,
        currentQuery, 
        props.customParameters,
        {
          queue: {
            id: uuid,
            mode: 'abort'
          },
          setRequestInit,
      })
      .then(async (data: RequestTileResponse) => {
        
      
        /* 层级改变了准备删除原有所有的元素 */
        const oElements = source.elements.toArray()
        let isZoomChanged = false
        let delElements: __esri.MediaElement[] = []
        if (data.zoom !== currentSource.zoom) { 
          isZoomChanged = true
          // 层级切换了 清除原有元素
          delElements = oElements
        }
        currentSource.zoom = data.zoom
        /* end 层级改变了准备删除原有所有的元素 */

        const nElements:__esri.MediaElement[] = []
        for (const element of data.elements) {
          try {
            const image = await loadImage(element.url)
            element.image = element.url
          } catch (error) {
            console.error('load image error', element.url)
            continue
          }

          const mediaElement = createMediaElement(element, data.zoom)
          if (mediaElement) {
            nElements.push(mediaElement)
          }
        }
        

        if (isZoomChanged) {
          addManyWithRetry(nElements, data.zoom)
          
          // source.elements.removeMany(delElements)
        } else {
          const { addRows, deleteRows } = compareArray(oElements, nElements, 'id')
          addManyWithRetry(addRows, data.zoom)
          // source.elements.removeMany(deleteRows)
          delElements = deleteRows
        }

        return delElements
      }).then((delElements) => {
        setTimeout(() => {
          const { updateRows } = compareArray(
            source.elements.toArray(), 
            delElements, 
            'id'
          )
          source.elements.removeMany(updateRows)
        }, 800)
      })
    }


    function createMediaElement (
      element: MediaTile,
      zoom: number
    ) {
      if (element.type === 'image') {
        const imageElement = new ImageElement({
          image: element.image,
          georeference: new ExtentAndRotationGeoreference({
            extent: {
              ...element.extent,
              spatialReference: {
                wkid: 4326,
              },
            },
          }),
        })
        imageElement['id'] = element.id
        return imageElement
      } 
    }

    function setRequestInit (config: RequestInit) {
      const headers = config.headers as Headers
      for (const key in props.headers) {
        headers.set(key, props.headers[key])
      }
      return config
    }
    return {
      layerLoad,
      source,
    }
  },
})
</script>
<template>
  <VaMediaLayer
    :source="source"
    @load="layerLoad"
  >
    <Capabilities
      :url="url"
      :layerName="layerName"
      :headers="headers"
      :customParameters="customParameters"
    ></Capabilities>
    <slot></slot>
  </VaMediaLayer>
</template>
