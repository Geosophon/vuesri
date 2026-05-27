<script lang="ts">
import { sMitter } from '@vuesri-core/shared/symbol'
import { useView, useGraphic } from '@vuesri-core/shared/use'
import { defineComponent, onUnmounted } from 'vue'
import { emits } from './ctx'
import { createMitterToggleHandler } from '@vuesri-core/shared/mitter'
import type { SceneViewGraphicHit } from '@arcgis/core/views/types'

export default defineComponent({
  emits,
  setup (props, { emit }) {
    const view = useView()
    const graphic = useGraphic()
    const mitter = view[sMitter]
    const MitterToggleHandler = createMitterToggleHandler(mitter)

    /* click mitter */
    const clickMitter = new MitterToggleHandler('click', (e) => {
      const { hitTestResult } = e
      const results = hitTestResult.results as SceneViewGraphicHit[]
      let result: SceneViewGraphicHit|undefined
      if (results[0]?.graphic === graphic) {
        result = results[0]
      }
      emit('click', { ...e, result, graphic  })
    })
    clickMitter.add()
    onUnmounted(() => {
      clickMitter.remove()
    })
    /* click mitter end */

    return () => null
  },
})
</script>
