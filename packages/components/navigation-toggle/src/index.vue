<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, watchEffect } from 'vue'
import { NavigationToggle } from '@vuesri-core/arcgis'
import { useSceneView } from '@vuesri-core/composables'
import { _VaViewUiUse } from '@vuesri-core/components/view-ui'
import { useSetVisible } from '@vuesri-core/composables/attrs'
export default defineComponent({
  name: 'VaNavigationToggle',
  props,
  emits,
  setup (props, { emit }) {
    const view = useSceneView()
    const navigationToggle = new NavigationToggle({
      view,
    })

    navigationToggle.viewModel.navigationMode = props.navigationMode

    watchEffect(() => {
      if (navigationToggle.viewModel.navigationMode !== props.navigationMode) {
        navigationToggle.toggle()
      }
    })

    _VaViewUiUse.useAddUi(view.ui, navigationToggle, props)
    useSetVisible(navigationToggle, props)

    emit('load', {
      view,
      navigationToggle,
    })


    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
