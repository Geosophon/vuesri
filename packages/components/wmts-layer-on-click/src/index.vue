<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, onActivated, onDeactivated, onUnmounted } from 'vue'
import { useView, useWmtsLayer } from '@vuesri-core/composables'
import { sMitter } from '@vuesri-core/shared'
import { createMitterToggleHandler } from '@vuesri-core/shared/mitter'
import { esriRequest } from '@vuesri-core/arcgis'
import type { RequestResponse } from '@arcgis/core/request/types'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'

export default defineComponent({
  name: 'VaWmtsLayerOnClick',
  props,
  emits,
  setup (props, { emit }) {
    const view =  useView() as MapView | SceneView
    const layer = useWmtsLayer()

    
    const mitter = view[sMitter]

    const MitterToggleHandler = createMitterToggleHandler(mitter)
    const clickHandler = new MitterToggleHandler('click', async (e) => {
      const { event } = e
      const activeLayer = layer.activeLayer
      await layer.when()
     
      
      const mapPoint = event.mapPoint

      const layerId = activeLayer.id
      const tileInfo = activeLayer.tileMatrixSet.tileInfo
      const origin = tileInfo.origin
      const currentZoom = view.zoom
      const currentLOD = tileInfo.lods.find((item) => {
        return item.level === currentZoom + 1
      })

  
      if  (!currentLOD) return 

      const [tileWidth, tileHeight] = tileInfo.size

      const fx = (mapPoint.x - origin.x) / (
        currentLOD.resolution * tileWidth
      )
      const fy = (origin.y - mapPoint.y) / (
        currentLOD.resolution * tileHeight
      )
   

      var tileCol = Math.floor(fx)
      var tileRow = Math.floor(fy)

      const i = Math.round((fx - tileCol) * tileWidth)
      const j = Math.round((fy - tileRow) * tileHeight)


   
      let requestResponse: RequestResponse<any>|undefined
      if (layerId) {

        requestResponse = await esriRequest(layer.url, {
          query: {
            SERVICE: 'WMTS',
            LAYER: layerId,
            REQUEST: 'GetFeatureInfo',

            VERSION: '1.0.0',
            // FORMAT: 'application/json',
            INFOFORMAT: 'application/json',
            TILECOL: tileCol,
            TILEROW: tileRow,
            TILEMATRIX: currentLOD.levelValue,
            // TILEMATRIX: activeLayer.tileMatrixSet.id,
            TILEMATRIXSET: activeLayer.tileMatrixSet.id,
            I: i,
            J: j,
          },

        }).catch(() => {
          return undefined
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
