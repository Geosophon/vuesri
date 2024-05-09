<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, watchEffect } from 'vue'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { MediaLayer } from '@vuesri-core/arcgis/4.24'
import { useView } from '@vuesri-core/composables'
export default defineComponent({
  name: 'VaMediaLayer',
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const map = view.map
    const layer = new MediaLayer({
      ...props.defaultOptions,
    })
    watchEffect(() => {
      layer.source = props.source
    })


    _VaLayerUse.useAddLayer(map, layer, props)
    _VaLayerUse.useSetLayerOptions(layer, props)
    
    provide('vaMediaLayer', layer)
    provide('vaLayer', layer)
    

    
    emit('load', {
      layer,
      view,
    })
    
    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
