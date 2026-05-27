<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, nextTick, onBeforeUnmount, shallowReactive, shallowRef, watch } from 'vue'
import { VaMediaLayer, __VaMediaLayer, _VaMediaLayerCtx } from '@vuesri-core/components/media-layer'
import { ExtentAndRotationGeoreference, ImageElement, LocalMediaElementSource } from '@vuesri-core/arcgis/4.24'
import { reactiveUtils } from '@vuesri-core/arcgis/4.23'
import { useView } from '@vuesri-core/composables'
import { Extent, Graphic, Handles, SimpleFillSymbol, TextSymbol, webMercatorUtils } from '@vuesri-core/arcgis'
import { RequestTileParams, RequestTileResponse, MediaTile, LoadEvent } from './types'
import { compareArray } from '@vunk/core/shared/utils-array'
import { fetchMediaTile } from './api'
import Capabilities from './capabilities.vue'
import { AnyFunc } from '@vunk/core'
import { useDeferred } from '@vunk/core/composables'
import { VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import { uniqueId } from 'lodash-es'
import type { MediaElement } from '@arcgis/core/layers/media/types'
import type arcgisCoreGraphic from '@arcgis/core/Graphic'
import type geometryExtent from '@arcgis/core/geometry/Extent'
import type LayerView from '@arcgis/core/views/layers/LayerView'
import type MediaLayer from '@arcgis/core/layers/MediaLayer'
import type MapView from '@arcgis/core/views/MapView'
import type SceneView from '@arcgis/core/views/SceneView'

export default defineComponent({
  name: 'VaMediaTileLayer',
  components: {
    VaMediaLayer,
    Capabilities,
    VaGraphicsLayer,
  },
  props,
  emits,
  setup (props, { emit }) {
    const view = useView() as SceneView | MapView
    // const uuid = Math.random().toString(36).substring(2, 9)
    const layerEmits = _VaMediaLayerCtx.createOnEmits(emit, ['load'])

    const source = new LocalMediaElementSource({
      elements: [],
    })
    const layerRef = shallowRef<MediaLayer>()
    const layerViewDef = useDeferred<LayerView>()
    const layerLoad: __VaMediaLayer.OnLoad = (e) => {
      e.layer.when(() => {
        layerRef.value = e.layer
      })
      e.layer.on('layerview-create', (e) => {
        layerViewDef.resolve(e.layerView)
      })
      nextTick(() => { // 确保插件已经加载
        emit('load', e as LoadEvent)
      })
    }
    const whenUpdated = async (cb: AnyFunc) => {
      const layerView = await layerViewDef.promise
      reactiveUtils
        .whenOnce(() => !layerView.updating)
        .then(cb)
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
        extent4326 &&
        (view.extent.spatialReference.wkid === 102100
        || view.extent.spatialReference.wkid === 3857)
      ) {
        extent4326 = webMercatorUtils.webMercatorToGeographic(view.extent) as geometryExtent
      }
      const extent = extent4326


      if (extent)  {
        currentQuery.BBOX = new Extent({
          xmin: extent.xmin,
          ymin: extent.ymin,
          xmax: extent.xmax,
          ymax: extent.ymax,
          spatialReference: {
            wkid: 4326,
          },
        })
      }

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
    // const throttleRefresh = throttle(refresh, 800)
    // const dragOn = view.on('drag', () => {
    //   throttleRefresh()
    // })
    // handles.add(dragOn)
    
    onBeforeUnmount(() => {
      handles.removeAll()
    })
    /* end of query */

    /* cache */
    const currentSource = shallowReactive({
      zoom: 0,
    })
    function addManyWhenUpdated (
      elements: MediaElement[],
    ) {
      if (elements.length === 0) return
      whenUpdated(() => source.elements.addMany(elements))
      
    }
    /* end of cache */

    function refresh () {
      setCurrentQuery()
      read()
    }


    watch(() => [
      props.url,
      props.layerName,
      props.customParameters,
      props.headers,
    ], () => {
      refresh()
    }, {
      immediate: true,
      deep: true,
    })


    function createMediaElement (
      element: MediaTile,
    ) {
      if (element.type === 'image') {
        const imageElement = new ImageElement({
          image: element.url,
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


    /* show geo slot for dev */
    const geoslotSource = shallowRef<arcgisCoreGraphic[]>([])
    const addGeoslotSourceGraphics = (tiles: MediaTile[]) => {

      geoslotSource.value = []
      const geoslotGraphics: arcgisCoreGraphic[] = []
          
      tiles.forEach(element => {
        geoslotGraphics.push(new Graphic({
          geometry: new Extent({
            ...element.extent,
            spatialReference: {
              wkid: 4326,
            },
          }).center,
          attributes: {
            id: uniqueId(),
          },
          symbol: new TextSymbol({
            text: element.id.split('_')[1],
            color: 'red',
            font: {
              size: 12,
              weight: 'bold',
            },
      
          }),
        }))

        geoslotGraphics.push(new Graphic({
          geometry: new Extent({
            ...element.extent,
            spatialReference: {
              wkid: 4326,
            },
          }),
          attributes: {
            id: uniqueId(),
          },
          symbol: new SimpleFillSymbol({
          // 红色边框, 中间透明
            color: [255, 0, 0, 0],
            outline: {
              color: [255, 0, 0, 1],
              width: 1,
            },
          }),
        }))
      })

      geoslotSource.value = geoslotGraphics
      

    }
    /* end of show geo slot for dev  */


    function read () {
      if (!props.url) return
      return fetchMediaTile(
        props.url,
        currentQuery, 
        props.customParameters,
        {
          queue: {
            id: props.layerName,
            mode: 'wait',
          },
          setRequestInit,
        })
        .then(async (data: RequestTileResponse) => {
 
    
          emit('request', data)
          /* 层级改变了准备删除原有所有的元素 */
          const oElements = source.elements.toArray()
          let isZoomChanged = false
          let delElements: MediaElement[] = []
          if (data.zoom !== currentSource.zoom) { 
            isZoomChanged = true
            // 层级切换了 清除原有元素
            delElements = oElements
          }
          currentSource.zoom = data.zoom
          /* end 层级改变了准备删除原有所有的元素 */

          const nElements:MediaElement[] = []

          if (!data.elements) return

          props.showGeoSlot && addGeoslotSourceGraphics(data.elements)


          for (const element of data.elements) {
            const mediaElement = createMediaElement(
              element,
            )
            if (mediaElement) {
              nElements.push(mediaElement)
            }
          }

          if (isZoomChanged) {
            addManyWhenUpdated(nElements)
          } else {
            const { addRows, deleteRows } = compareArray(oElements, nElements, 'id')
            addManyWhenUpdated(addRows)
            delElements = deleteRows
          }

          return delElements
        }).then((delElements) => {
          setTimeout(() => {
            if (!delElements) return
            const { updateRows } = compareArray(
              source.elements.toArray(), 
              delElements, 
              'id',
            )
            if (updateRows.length === 0) return
            if (layerViewDef.value?.updating) return
            whenUpdated(() => source.elements.removeMany(updateRows))
          }, 400)
        }).catch(err => {
          // if (err.name === 'AbortError') return
          console.error(err)
        
        })
    }


    return {
      layerLoad,
      source,
      layerEmits,
      geoslotSource,
    }
  },
})
</script>
<template>
  <VaMediaLayer
    :source="source"
    :retry-times="retryTimes"
    :retry-interval="retryInterval"
    @load="layerLoad"
    v-on="layerEmits"
  >
    <Capabilities
      :url="url"
      :layer-name="layerName"
      :headers="headers"
      :custom-parameters="customParameters"
    ></Capabilities>
    <slot></slot>
    <VaGraphicsLayer
      v-if="showGeoSlot"
      :graphics="geoslotSource"
    ></VaGraphicsLayer>
  </VaMediaLayer>
</template>
