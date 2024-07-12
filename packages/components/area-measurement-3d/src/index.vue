<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, onBeforeUnmount } from 'vue'
import { AreaMeasurement3D } from '@vuesri-core/arcgis'
import { _VaViewUiUse } from '@vuesri-core/components/view-ui'
import { useSetVisible } from '@vuesri-core/composables/attrs'
import { useSceneView } from '@vuesri-core/composables'
export default defineComponent({
  name: 'VaAreaMeasurement3d',
  props,
  emits,
  setup (props, { emit }) {
    const view = useSceneView()
    const areaMeasurement3dUi = new AreaMeasurement3D({
      view,
      ...props.defaultOptions,
    })
    onBeforeUnmount(() => {
      areaMeasurement3dUi.destroy()
    })

    _VaViewUiUse.useAddUi(view.ui, areaMeasurement3dUi, props)
    
    useSetVisible(areaMeasurement3dUi, props)

  
    
    emit('load', {
      ui: areaMeasurement3dUi,
      view,
    })
    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
