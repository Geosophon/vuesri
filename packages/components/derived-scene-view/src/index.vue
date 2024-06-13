<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide } from 'vue'
import { VaSceneView, _VaSceneViewCtx } from '@vuesri-core/components/scene-view'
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
  setup (props) {
    const coreProps = _VaSceneViewCtx.createBindProps(props)
    const pView = useView() as __esri.SceneView | __esri.MapView
  
    provide('vaParentView', pView)
    return { 
      coreProps,
    }
  },
})
</script>
<template>
  <VaSceneView 
    v-bind="coreProps"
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
