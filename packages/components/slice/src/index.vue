<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, watch } from 'vue'
import { Slice } from '@vuesri-core/arcgis'
import { useSceneView } from '@vuesri-core/composables'
import { _VaViewUiUse } from '@vuesri-core/components/view-ui'

export default defineComponent({
  name: 'VaSlice',
  emits,
  props,
  setup (props, { emit }) {
    const view = useSceneView()
    const slice = new Slice({
      view,
      ...props.defaultOptions,
    })

    watch(() => ({...props.viewModel}), () => {
      Reflect.ownKeys(props.viewModel).forEach((key) => {
        slice.viewModel[key] = props.viewModel[key]
      })
    }, {
      immediate: true,
    })
    _VaViewUiUse.useAddUi(view.ui, slice, props)
    
    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
