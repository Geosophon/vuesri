<script lang="ts">
import { useView, useWmsLayer } from '@vuesri-core/composables'
import { props, emits } from './ctx'
import { defineComponent, onActivated, onDeactivated, onUnmounted } from 'vue'
import { sMitter } from '@vuesri-core/shared'
import { createMitterToggleHandler } from '@vuesri-core/shared/mitter'
import { esriRequest } from '@vuesri-core/arcgis'
import { isCallable } from '@vunk/core/shared/utils-function'
import type { RequestResponse } from '@arcgis/core/request/types'
import type WMSSublayer from '@arcgis/core/layers/support/WMSSublayer'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'

export default defineComponent({
  name: 'VaWmsLayerOnClick',
  props,
  emits,
  setup (props, { emit }) {
    const view =  useView() as MapView | SceneView
    const layer = useWmsLayer()

    
    const mitter = view[sMitter]

    const MitterToggleHandler = createMitterToggleHandler(mitter)

    const clickHandler = new MitterToggleHandler('click', async (e) => {

      const { event } = e
      const sublayers = layer.sublayers as unknown as WMSSublayer[]

      const usedLayers = sublayers
        .filter((item) => {
          return item.visible && item.queryable && item.name
        })
        .map(({ name }) => name)

      usedLayers.push(...props.extras)

      const usedLayersName = usedLayers.join()

      const { xmin, ymin, xmax, ymax, spatialReference: { wkid } } = view.extent
      const bbox = `${xmin},${ymin},${xmax},${ymax}`
      const crs = `EPSG:${wkid}`
      let requestResponse: RequestResponse<any>|undefined
      if (usedLayersName) {
        requestResponse = await esriRequest(layer.featureInfoUrl, {
          query: {
            SERVICE: 'WMS',
            LAYERS: usedLayersName,
            QUERY_LAYERS: usedLayersName,
            REQUEST: 'GetFeatureInfo',
            INFO_FORMAT: 'application/json',
            FEATURE_COUNT: 5,
            BBOX: bbox,
            CRS: crs,
            WIDTH: view.width,
            HEIGHT: view.height,
            I: Math.round(event.x),
            J: Math.round(event.y),
            ...(
              isCallable(props.createQueryParameters) 
                ? props.createQueryParameters(event) 
                : {}
            ),
          },
    
        })
      }

      emit('click', {
        ...e,
        requestResponse,
      })

    })

    clickHandler.add()
    onUnmounted(() => {
      clickHandler.remove()
    })
    onDeactivated(() => {
      clickHandler.remove()
    })
    onActivated(() => {
      clickHandler.add()
    })

    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
