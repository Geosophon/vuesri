<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, onBeforeUnmount } from 'vue'
import { _VaViewUiUse } from '@vuesri-core/components/view-ui'
import { useSetVisible } from '@vuesri-core/composables/attrs'
import { useSceneView } from '@vuesri-core/composables'
import { DirectLineMeasurement3D } from '@vuesri-core/arcgis'

export default defineComponent({
  name: 'VaDirectLineMeasurement3d',
  props,
  emits,
  setup (props, { emit }) {

    const view = useSceneView()
    const ui = new DirectLineMeasurement3D({
      view,
      ...props.defaultOptions,
    })
    onBeforeUnmount(() => {
      ui.destroy()
    })

    _VaViewUiUse.useAddUi(view.ui, ui, props)
    
    useSetVisible(ui, props)

  
    
    emit('load', {
      ui,
      view,
    })
    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
