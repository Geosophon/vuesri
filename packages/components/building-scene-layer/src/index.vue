<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, watchEffect } from 'vue'
import { BuildingSceneLayer, Map } from '@vuesri-core/arcgis'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { useSceneView } from '@vuesri-core/composables'
export default defineComponent({
  name: 'VaBuildingSceneLayer',
  props,
  emits,
  setup (props, { emit }) {
    const view = useSceneView()
    const map = view.map as Map
    const layer = new BuildingSceneLayer({
      ...props.defaultOptions,
    })
    watchEffect(() => {
      layer.url = props.url
    })
    _VaLayerUse.useSetLayerOptions(layer, props)
    _VaLayerUse.useAddLayer(map, layer, props)
    emit('load', {
      view,
      layer,
    })
    return {
      layer,
    }
  },
})
</script>
<template>
  <slot></slot>
</template>
