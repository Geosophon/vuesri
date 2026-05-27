<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, onMounted, onUnmounted, provide, ref } from 'vue'
import { useView } from '@vuesri-core/shared/use'
import { Print } from '@vuesri-core/arcgis'
import { useAddUi } from '@vuesri-core/components/view-ui/src/use'
import type MapView from '@arcgis/core/views/MapView'

export default defineComponent({
  name: 'VaPrint',
  props,
  emits,
  setup (props, { emit }) {
    const view = useView() as MapView

    const uiNode = ref()
    const ready = ref(false)

    // core
    onMounted(() => {
      
      const print = new Print({
        container: uiNode.value,
        view,
        ...props.defaultOptions,
      })

      useAddUi(view.ui, print, props)
      provide('vaSketch', print)

      ready.value = true

      emit('load', { print, view })

      onUnmounted(() => {
        print.destroy()
      })

    })


    return {
      uiNode,
      ready,
    }
  },
})
</script>
<template>
  <div
    ref="uiNode"
    class="va-print-x"
  >
    <template v-if="ready">
      <slot></slot>
    </template>
  </div>
</template>
