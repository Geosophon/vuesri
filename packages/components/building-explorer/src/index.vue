<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, watchEffect } from 'vue'
import { BuildingExplorer } from '@vuesri-core/arcgis'
import { useSceneView } from '@vuesri-core/composables'
import { _VaViewUiUse } from '@vuesri-core/components/view-ui'
import type BuildingSceneLayer from '@arcgis/core/layers/BuildingSceneLayer'
import type Collection from '@arcgis/core/core/Collection'

export default defineComponent({
  name: 'VaBuildingExplorer',
  props,
  emits,
  setup (props, { emit }) {
    const view = useSceneView()
    const buildingExplorer = new BuildingExplorer({
      view,
      ...props.defaultOptions,
    })
    watchEffect(() => {
      buildingExplorer.layers = props.layers as unknown as Collection<BuildingSceneLayer>
    })
    _VaViewUiUse.useAddUi(view.ui, buildingExplorer, props)
    emit('load', {
      buildingExplorer,
      view,
    })
    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
