<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, onMounted, provide, ref } from 'vue'
import { useView } from '@vuesri-core/shared/use'
import { BasemapToggle } from '@vuesri-core/arcgis'
import { useSetVisible } from '@vuesri-core/composables/attrs'
import { _VaViewUiUse } from '@vuesri-core/components/view-ui'

type View = __esri.MapView | __esri.SceneView
export default defineComponent({
  name: 'VaBasemapToggle',
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const toggleNode = ref()
    const basemapToggle = new BasemapToggle({
      view: view as View,
      ...props.defaultOptions,
    })

    useSetVisible(basemapToggle, props)
    provide('vaBasemapToggle', basemapToggle)
    onMounted(() => {
      basemapToggle.container = toggleNode.value

      _VaViewUiUse.useAddUi((view as View).ui, basemapToggle, props)
      emit('load', { view, basemapToggle })
    })

    return {
      toggleNode,
    }
  },
})
</script>
<template>
  <div ref="toggleNode">
    <slot></slot>
  </div>
</template>
