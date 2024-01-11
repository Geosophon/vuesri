<script lang="ts">
import { emits, props } from './ctx'
import { defineComponent, ref } from 'vue'
import { useLayer, useView } from '@vuesri-core/shared/use'
export default defineComponent({
  name: 'VaLayerWhen',
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const layer = props.layer || useLayer()
    
    // core
    const ready = ref(false)

    layer.when().then(() => {
      ready.value = true
      emit('load', { view, layer })
    })
    return {
      ready,
      view,
      layer,
    }
  },
})
</script>
<template>
  <slot
    v-if="ready"
    :view="view"
    :layer="layer"
  ></slot>
</template>
