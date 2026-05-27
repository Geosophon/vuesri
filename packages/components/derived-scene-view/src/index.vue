<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide } from 'vue'
import { VaSceneView, _VaSceneViewCtx } from '@vuesri-core/components/scene-view'
import { useView } from '@vuesri-core/composables'
import { ViewSyncViewpoint } from '@vuesri-core/components/view'
import type MapView from '@arcgis/core/views/MapView'
import type SceneView from '@arcgis/core/views/SceneView'

export default defineComponent({
  name: 'VaDerivedSceneView',
  components: {
    ViewSyncViewpoint,
    VaSceneView,
  },
  props,
  emits,
  setup (props) {
    const coreProps = _VaSceneViewCtx.createBindProps(props)
    const pView = useView() as SceneView | MapView
  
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
    @load="$emit('load', $event)"
  >
    <ViewSyncViewpoint
      :sync-key="'__va_derived_scene_view_sync_init__'"
      :synchronization="synchronization"
    ></ViewSyncViewpoint>
    <slot></slot>
  </VaSceneView>
</template>
