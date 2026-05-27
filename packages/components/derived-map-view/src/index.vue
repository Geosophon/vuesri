<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide } from 'vue'
import { VaMapView, _VaMapViewCtx } from '@vuesri-core/components/map-view'
import { useView } from '@vuesri-core/composables'
import { ViewSyncViewpoint } from '@vuesri-core/components/view'
import type MapView from '@arcgis/core/views/MapView'
import type SceneView from '@arcgis/core/views/SceneView'

export default defineComponent({
  name: 'VaDerivedMapView',
  components: {
    ViewSyncViewpoint,
    VaMapView,
  },
  props,
  emits,
  setup (props) {
    const coreProps = _VaMapViewCtx.createBindProps(props)
    const pView = useView() as SceneView | MapView
    provide('vaParentView', pView)
    return {
      coreProps,
    }
  },
})
</script>
<template>
  <VaMapView
    v-bind="coreProps"
    class="va-derived-map-view" 
    :style="{
      'pointer-events': pointerEvents,
    }"
    @load="$emit('load', $event)"
  >
    <ViewSyncViewpoint
      :sync-key="'__va_derived_map_view_sync_init__'"
      :synchronization="synchronization"
    ></ViewSyncViewpoint>
    <slot></slot>
  </VaMapView>
</template>
