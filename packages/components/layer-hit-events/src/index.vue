<script lang="ts">
import { sMitter } from '@vuesri-core/shared/symbol'
import { useLayer, useView } from '@vuesri-core/shared/use'
import { defineComponent, onUnmounted } from 'vue'
import { createMitterToggleHandler } from '@vuesri-core/shared/mitter'
import { emits } from './ctx'

export default defineComponent({
  emits,
  setup (props, { emit }) {
    const view = useView() as __esri.MapView | __esri.SceneView
    const layer = useLayer() as __esri.FeatureLayer | __esri.GraphicsLayer | __esri.MediaLayer | __esri.WFSLayer | __esri.SceneLayer
    const mitter = view[sMitter]
    const MitterToggleHandler = createMitterToggleHandler(mitter)

    /* click mitter */
    const clickMitter = new MitterToggleHandler('click', (e) => {
      const { hitTestResult } = e
      const results = hitTestResult.results as (__esri.GraphicHit | __esri.MediaHit)[] 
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
      const results = hitTestResult.results as (__esri.GraphicHit | __esri.MediaHit)[] 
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
