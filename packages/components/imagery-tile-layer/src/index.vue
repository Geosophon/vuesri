<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, watchEffect } from 'vue'
import { ImageryTileLayer, Map } from '@vuesri-core/arcgis'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { _VaBlendLayerUse } from '@vuesri-core/components/blend-layer'
import { useView } from '@vuesri-core/shared/use'
export default defineComponent({
  name: 'VaImageryTileLayer',
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const map = view.map as Map
    const layer = new ImageryTileLayer({
      ...props.defaultOptions,
    })
    watchEffect(() => {
      layer.url = props.url as string
    })
    watchEffect(() => {
      if (props.renderer === undefined) return
      layer.renderer = props.renderer
    })

    _VaBlendLayerUse.useSetBlendLayerOptions(layer, props)
    _VaLayerUse.useAddLayer(map, layer, props)
    emit('load', { 
      view,
      layer,
    })
    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
