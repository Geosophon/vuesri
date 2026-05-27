<script lang="ts">
import { sMitter } from '@vuesri-core/shared/symbol'
import { useLayer, useView } from '@vuesri-core/shared/use'
import { defineComponent, onUnmounted } from 'vue'
import { createMitterToggleHandler } from '@vuesri-core/shared/mitter'
import { emits } from './ctx'
import type { SceneViewMediaHit, SceneViewGraphicHit } from '@arcgis/core/views/types'
import type SceneLayer from '@arcgis/core/layers/SceneLayer'
import type WFSLayer from '@arcgis/core/layers/WFSLayer'
import type MediaLayer from '@arcgis/core/layers/MediaLayer'
import type GraphicsLayer from '@arcgis/core/layers/GraphicsLayer'
import type FeatureLayer from '@arcgis/core/layers/FeatureLayer'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'

export default defineComponent({
  emits,
  setup (props, { emit }) {
    const view = useView() as MapView | SceneView
    const layer = useLayer() as FeatureLayer | GraphicsLayer | MediaLayer | WFSLayer | SceneLayer
    const mitter = view[sMitter]
    const MitterToggleHandler = createMitterToggleHandler(mitter)

    /* click mitter */
    const clickMitter = new MitterToggleHandler('click', (e) => {
      const { hitTestResult } = e
      const results = hitTestResult.results as (SceneViewGraphicHit | SceneViewMediaHit)[] 
      const result = results.find(item => {
    
        if (item.type === 'media') {
          return item.layer === layer
        } else {
          return item.graphic?.layer === layer
        }

      })
      emit('click', { ...e, result, layer })
    })
    clickMitter.add()
    onUnmounted(() => {
      clickMitter.remove()
    })
    /* click mitter end */

    /* pointer move mitter */
    const pinterMoveMitter = new MitterToggleHandler('pointer-move', (e) => {
      const { hitTestResult } = e
      const results = hitTestResult.results as (SceneViewGraphicHit | SceneViewMediaHit)[] 
      const result = results.find(item => {
    
        if (item.type === 'media') {
          return item.layer === layer
        } else {
          return item.graphic?.layer === layer
        }

      })
      
      emit('pointerMove', { ...e, result, layer })
    })
    pinterMoveMitter.add()
    onUnmounted(() => {
      pinterMoveMitter.remove()
    })
    /* pointer move mitter */


    return () => null
  },
})
</script>
