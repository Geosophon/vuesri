<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, watchEffect } from 'vue'
import { ElevationLayer } from '@vuesri-core/arcgis'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { useSceneView } from '@vuesri-core/composables'

export default defineComponent({
  name: 'VaElevationLayer',
  props,
  emits,
  setup (props, { emit }) {
    const view = useSceneView()
    const layer = new ElevationLayer({
      ...props.defaultOptions,
    })

    watchEffect(() => {
      props.url && (layer.url = props.url)
    })

    
    _VaLayerUse.useSetLayerBasicOptions(layer, props)
    _VaLayerUse.useScaleVisibleHandler(view, props, (v) => {
      layer.visible = v
    })

    _VaLayerUse.useAddLayer(view.map!.ground.layers, layer, props)

    provide('vaLayer', layer)
    provide('vaElevationLayer', layer)
    

    emit('load', { view, layer })



    
    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
