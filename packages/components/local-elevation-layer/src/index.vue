<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, watchEffect } from 'vue'
import { LocalElevationLayer } from '@vuesri-core/components/local-elevation-layer'

import { _VaLayerUse } from '@vuesri-core/components/layer'
import { useSceneView } from '@vuesri-core/composables'

export default defineComponent({
  name: 'VaLocalElevationLayer',
  props,
  emits,
  setup (props, { emit }) {
    const view = useSceneView()
    const layer = new LocalElevationLayer({
      ...props.defaultOptions,
    })

    watchEffect(() => {
      layer.source = props.source
    })
    watchEffect(() => {
      if (props.renderer) {
        layer.renderer = props.renderer
      }
    })


   
    _VaLayerUse.useSetLayerBasicOptions(layer, props)
    _VaLayerUse.useScaleVisibleHandler(view, props, (v) => {
      layer.visible = v
    })
    
    _VaLayerUse.useAddLayer(view.map!.ground.layers, layer, props)

    provide('vaLayer', layer)

    emit('load', { view, layer })

    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
