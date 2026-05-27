<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, watchEffect } from 'vue'
import { ImageryLayer, Map } from '@vuesri-core/arcgis'
import { useView } from '@vuesri-core/composables'
import { _VaLayerUse } from '@vuesri-core/components/layer'

export default defineComponent({
  name: 'VaImageryLayer',
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const map = view.map as Map
    const layer = new ImageryLayer({
      ...props.defaultOptions,
    })
    watchEffect(() => {
      layer.url = props.url
    })
    watchEffect(() => {
      if (props.renderer === undefined) return
      layer.renderer = props.renderer
    })

    _VaLayerUse.useAddLayer(map, layer, props)
    _VaLayerUse.useSetLayerOptions(layer, props)
    emit('load', {
      layer,
      view,
    })
    provide('vaLayer', layer)
    provide('vaImageryLayer', layer)

    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
