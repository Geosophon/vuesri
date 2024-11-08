<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, watchEffect } from 'vue'
import { NavigationToggleViewModel } from '@vuesri-core/arcgis'
import { useSceneView } from '@vuesri-core/composables'
export default defineComponent({
  name: 'VaNavigationToggleViewModel',
  props,
  emits,
  setup (props, { emit }) {
    const view = useSceneView() 
    const navigationToggleViewModel = new NavigationToggleViewModel({
      view,
    })

    watchEffect(() => {
      if (props.navigationMode) {
        navigationToggleViewModel.navigationMode = props.navigationMode
      }
    })

    emit('load', {
      view,
      navigationToggleViewModel,
    })

    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
