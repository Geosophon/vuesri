<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, onMounted, provide, ref, StyleValue, onUnmounted } from 'vue'

import { SceneView, Map as EsriMap } from '@vuesri-core/arcgis'
import { sMitter } from '@vuesri-core/shared/symbol'
import mitt from 'mitt'
import { ViewEvents, ViewWatchs } from '@vuesri-core/components/view'
export default defineComponent({
  name: 'VaSceneView',
  components: {
    ViewEvents, ViewWatchs,
  },
  inheritAttrs: false,
  props,
  emits,
  setup (props, { emit }) {
    const viewNode = ref<HTMLDivElement>()
    // core
    const map = new EsriMap()
    const view = new SceneView({
      map,
      ...props.defaultOptions,
    })
    view[sMitter] = mitt() // 为 view 安装一个事件总线
    view.ui.components = []
    ;(window as any).__VA_SCENE_VIEW__ = view
        
    /* set cursor */
    const eventCursor = ref('')
    const cursorStyle = computed(() => ({
      '--va-scene-view-cursor': props.cursor || eventCursor.value,
    }) as unknown as StyleValue)
    /* set cursor end */

    provide('vaView', view)
    provide('vaSceneView', view)

    onMounted(() => {
      view.container = viewNode.value as HTMLDivElement
      emit('load', { view })
    })
    

    onUnmounted(() => {
      view.destroy()
    })

    

    return {
      viewNode,
      eventCursor,
      cursorStyle,
    }
  },
})
</script>
<template>
  <slot name="before"></slot>
  <div
    ref="viewNode"
    :style="cursorStyle"
    class="va-scene-view va-view-x"
    v-bind="$attrs"
  >
    <ViewEvents
      v-model:cursor="eventCursor"
    ></ViewEvents>
    <ViewWatchs></ViewWatchs>
    <slot></slot>
  </div>
  <slot name="after"></slot>
</template>
<style>
.va-scene-view{
  width: 100%;
  height: 100%;
  cursor: var(--va-scene-view-cursor);
}
</style>
