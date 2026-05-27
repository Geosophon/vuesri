<script lang="ts">
import { defineComponent, onUnmounted } from 'vue'
import { emits, props } from './ctx'
import { useView } from '@vuesri-core/composables'
import { sCursor, sMitter } from '@vuesri-core/shared/symbol'
import { ToggleHandler } from '@vunk/core/shared/utils-class'
import { AnyFunc } from '@vunk/core'
import { throttle } from 'lodash-es'
import type { SceneViewMediaHit, SceneViewGraphicHit } from '@arcgis/core/views/types'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'

export default defineComponent({ props,
  emits,
  setup (props, { emit }) {
    const view = useView() as MapView | SceneView
    class ViewOnToggleHandler extends ToggleHandler {
      eventName: string
      private handler: AnyFunc
      cacheData: unknown
      constructor (eventName: string, handler: AnyFunc) {
        super()
        this.eventName = eventName
        this.handler = handler
      }
      add () {
        const hr = view.on(this.eventName as any, this.handler)
        this.removeHandler = hr.remove
      }
    }
    const mitter = view[sMitter]

    /* 点击事件 */
    const clickHandler = new ViewOnToggleHandler('click', async (event) => {
      const hitTestResult = await view.hitTest(event)
      // eslint-disable-next-line no-console
      console.log('va_view_click_event', {view, event, hitTestResult})
      mitter.emit('click', { view, event, hitTestResult })
    })
    clickHandler.add()
    onUnmounted(() => {
      clickHandler.remove()
    }) 
    /* 点击事件 end */

    /* 鼠标移动事件 */
    const pointerMoveHandler = new ViewOnToggleHandler('pointer-move', 
      throttle(
        async (event) => {
          const hitTestResult = await view.hitTest(event)
          const feature = hitTestResult.results[0] as SceneViewGraphicHit | SceneViewMediaHit
   
          let ownLayer
          if (feature) {
            if (feature.type === 'media') {
              ownLayer = feature.layer
            } else if (feature.type === 'graphic') {
              ownLayer = feature.graphic?.layer
            }
          } 
  
          // 根据第一个要素layer上指明的 cursor 改变鼠标样式
          if (ownLayer) {
            const cursor = ownLayer[sCursor]
            emit('update:cursor', cursor)
          } else {
            emit('update:cursor', 'initial')
          }
          mitter.emit('pointer-move', { view, event, hitTestResult })
        }, 600, {
          leading: false,
          trailing: true,
        },
      ) )

    pointerMoveHandler.add()
    onUnmounted(() => {
      pointerMoveHandler.remove()
    })
    /* 鼠标移动事件 end */

    return () => null
  },
})
</script>
