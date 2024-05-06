<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, onBeforeUnmount, shallowReactive, shallowRef } from 'vue'
import { VaMediaLayer, __VaMediaLayer } from '@vuesri-core/components/media-layer'
import { ExtentAndRotationGeoreference, ImageElement, LocalMediaElementSource } from '@vuesri-core/arcgis/4.24'
import { useView } from '@vuesri-core/composables'
import { Extent, Handles, webMercatorUtils } from '@vuesri-core/arcgis'
import { RequestBody, RequestResponse, MediaTile } from './types'
import { compareArray } from '@vunk/core/shared/utils-array'
import { throttle } from 'lodash-es'
import { fetchMediaTile } from './api'

export default defineComponent({
  name: 'VaMediaTileLayer',
  components: {
    VaMediaLayer,
  },
  props,
  emits,
  setup (props, { emit }) {
    const view = useView() as __esri.SceneView | __esri.MapView
    const source = new LocalMediaElementSource({
      elements: [],
    })

    const layerRef = shallowRef<__esri.MediaLayer>()
    const layerLoad: __VaMediaLayer.OnLoad = (e) => {
      e.layer.when(() => {
        layerRef.value = e.layer
      })
      emit('load', e)
    }


    /* query */
    const handles = new Handles()
    const currentQuery = shallowReactive({
      SERVICE: 'ZZTS',
    } as RequestBody)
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

    const pyramidCache: Map<
      number/* zoom */, 
      Map<string/* el.id */, __esri.MediaElement>
    > = new Map()
    const getPyramidCacheItem = (
      zoom: number, 
      id: string,
    ) => {
      if (pyramidCache.has(zoom)) {
        const zoomCache = pyramidCache.get(zoom)
        if (zoomCache && zoomCache.has(id)) {
          return zoomCache.get(id)
        }
      }
    }
    const setPyramidCacheItem = (
      zoom: number, 
      id: string, 
      el: __esri.MediaElement,
    ) => {
      if (!pyramidCache.has(zoom)) {
        pyramidCache.set(zoom, new Map())
      }
      const zoomCache = pyramidCache.get(zoom)
      if (zoomCache) {
        zoomCache.set(id, el)
      }
    }
    const removePyramidCacheItem = (
      zoom: number, 
      id: string,
    ) => {
      if (pyramidCache.has(zoom)) {
        const zoomCache = pyramidCache.get(zoom)
        if (zoomCache) {
          zoomCache.delete(id)
        }
      }
    }
    const retryHandles: Record<string, {
      count: number,
      handle?: __esri.WatchHandle,
    }> = {}
    function addManyWithRetry (
      elements: __esri.MediaElement[],
      zoom: number
    ) {
      source.elements.addMany(elements)

      elements.forEach((el) => {
        if (!retryHandles[el['id']]) {
          retryHandles[el['id']] = {
            count: 0,
          }
        }
        const handleInfo = retryHandles[el['id']]
        if (handleInfo?.handle) {
          handleInfo.handle.remove()
          if (!handleInfo.count) {
            handleInfo.count = 1
          }  else {
            handleInfo.count++
          }
        }

        handleInfo.handle = el.watch('loadStatus', (v) => {
          if (v === 'loaded') {
            setPyramidCacheItem(zoom, el['id'], el)
            handleInfo.handle?.remove()
          }
          if (v === 'failed') {
            removePyramidCacheItem(zoom, el['id'])
            source.elements.remove(el)
            handleInfo.handle?.remove()

            if (handleInfo?.count && handleInfo.count > 3) {
              return
            }

            setTimeout(() => {
              const retryEl = mediaElementClone(el)
              addManyWithRetry([retryEl], zoom)
            }, 1000)
          }
        })
      })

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
          setRequestInit: (config) => {
            const headers = config.headers as Headers
            for (const key in props.headers) {
              headers.set(key, props.headers[key])
            }
            return config
          },
        })
        .then((data: RequestResponse) => {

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

          const nElements = data.elements.reduce((acc, element) => {
            const mediaElement = createMediaElement(element, data.zoom)
            if (mediaElement) {
              acc.push(mediaElement)
            }
            return acc
          }, [] as Promise<__esri.MediaElement>[])


          if (isZoomChanged) {
            // source.elements.addMany(nElements)
            addManyWithRetry(nElements, data.zoom)
            // 定时清理任务
            setTimeout(() => {
              source.elements.removeMany(delElements)
            }, 1000)
          } else {
            const { addRows, deleteRows } = compareArray(oElements, nElements, 'id')
            addManyWithRetry(addRows, data.zoom)
            source.elements.removeMany(deleteRows)

          }
        })
    }


    async function createMediaElement (
      element: MediaTile,
      zoom: number
    ) {
      const cacheItem = getPyramidCacheItem(zoom, element.id)
      if (cacheItem) return cacheItem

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
    function mediaElementClone (element: __esri.MediaElement) {
      if (element.type === 'image') {
        const imageElement = new ImageElement({
          image: element.image,
          georeference: element.georeference,
        })
        imageElement['id'] = element['id']
        return imageElement
      } else {
        throw new Error('mediaElementClone not support type')
      }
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
    <slot></slot>
  </VaMediaLayer>
</template>
