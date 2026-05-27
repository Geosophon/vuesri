<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { useView } from '@vuesri-core/composables'
import { Zoom } from '@vuesri-core/arcgis'
import { _VaViewUiUse } from '@vuesri-core/components/view-ui'
import { useSetVisible } from '@vuesri-core/composables/attrs'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'

export default defineComponent({
  name: 'VaZoom',
  props,
  emits,
  setup (props, { emit }) {
    const view = useView() as MapView | SceneView
    const zoomUi = new Zoom({
      view,
      ...props.defaultOptions,
    })
    _VaViewUiUse.useAddUi(view.ui, zoomUi, props)
    
    useSetVisible(zoomUi, props)
    
    emit('load', {
      ui: zoomUi,
      view,
    })
    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
