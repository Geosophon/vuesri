<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide } from 'vue'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { useView } from '@vuesri-core/composables'
import SyncView from './sync-view.vue'

export default defineComponent({
  name: 'VaDerivedSceneView',
  components: {
    SyncView,
    VaSceneView,
  },
  props,
  emits,
  setup () {
    const pView = useView() as __esri.SceneView | __esri.MapView
  
    provide('vaParentView', pView)
    return { }
  },
})
</script>
<template>
  <VaSceneView 
    class="va-derived-scene-view" 
    :style="{
      'pointer-events': pointerEvents,
    }"
  >
    <SyncView
      :synchronization="synchronization"
    ></SyncView>
    <slot></slot>
  </VaSceneView>
</template>
