<script lang="ts">
import { computed, defineComponent, onMounted, onUnmounted, provide, ref, StyleValue } from 'vue'
import { Map as AMap, MapView } from '@vuesri-core/arcgis'
import { ViewEvents, ViewWatchs } from '@vuesri-core/components/view'
import { sMitter } from '@vuesri-core/shared/symbol'
import mitt from 'mitt'
import { props, emits } from './ctx'
import type viewsMapView from '@arcgis/core/views/MapView'

export default defineComponent({
  name: 'VaMapView',
  components: {
    ViewEvents, ViewWatchs,
  },
  inheritAttrs: false,
  props,
  emits,
  setup (props, { emit }) {
    const viewNode = ref<HTMLDivElement>()
    // init
    const map = new AMap()
    const view:viewsMapView = new MapView({
      map: map,
      ...props.defaultOptions,
    })
    view[sMitter] = mitt() // 为 view 安装一个事件总线
    view.ui.components = []
    ;(window as any).__VA_MAP_VIEW__ = view
    
    // set cursor
    const eventCursor = ref('')
    const cursorStyle = computed(() => ({
      '--va-map-view-cursor': props.cursor || eventCursor.value,
    }) as unknown as StyleValue)

    // provide
    provide('vaView', view)
    provide('vaMapView', view)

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
    class="va-map-view va-view-x"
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
.va-map-view{
  width: 100%;
  height: 100%;
  cursor: var(--va-map-view-cursor);
}
</style>
