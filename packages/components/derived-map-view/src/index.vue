<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide } from 'vue'
import { VaMapView } from '@vuesri-core/components/map-view'
import { useView } from '@vuesri-core/composables'
export default defineComponent({
  name: 'VaDerivedMapView',
  components: {
    VaMapView,
  },
  props,
  emits,
  setup (props, { emit }) {
    const pView = useView() as __esri.SceneView | __esri.MapView
    provide('vaParentView', pView)
    return {}
  },
})
</script>
<template>
  <VaMapView>
    <slot></slot>
  </VaMapView>
</template>
