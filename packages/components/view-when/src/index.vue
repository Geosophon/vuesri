<script lang="ts">
import { emits } from './ctx'
import { defineComponent, ref } from 'vue'
import { useView } from '@vuesri-core/shared/use'
export default defineComponent({
  name: 'VaViewWhen',
  emits,
  setup (props, { emit }) {
    const view = useView()
    
    // core
    const ready = ref(false)
    view.when().then(() => {
      ready.value = true
      emit('load', { view })
    })

    function getLayerByTitle (title: string) {
      return view.map.layers.find(item => {
        return item.title === title
      })
    }

    return {
      ready,
      view,
      getLayerByTitle,
    }
  },
})
</script>
<template>
  <slot
    v-if="ready"
    :view="view"
    :spatial-reference="view.spatialReference"
    :map="view.map"
    :layers="view.map.layers"
    :get-layer-by-title="getLayerByTitle"
  ></slot>
</template>
