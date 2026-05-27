<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, watchEffect } from 'vue'
import { useView } from '@vuesri-core/shared/use'
import { MapImageLayer } from '@vuesri-core/arcgis'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { VaLayerWhen } from '@vuesri-core/components/layer-when'
import { VaSublayersProvider } from '@vuesri-core/components/sublayers-provider'
import type Sublayer from '@arcgis/core/layers/support/Sublayer'
import type Collection from '@arcgis/core/core/Collection'

export default defineComponent({
  name: 'VaMapImageLayer',
  components: {
    VaLayerWhen,
    VaSublayersProvider,
  },
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const map = view.map
    // core
    const layer = new MapImageLayer({ ...props.defaultOptions })
    watchEffect(() => {
      layer.url = props.url
    })
    watchEffect(() => {
      if (!props.sublayers) return
      layer.sublayers = props.sublayers as unknown as Collection<Sublayer>
    })

    _VaLayerUse.useSetLayerOptions(layer, props)
    _VaLayerUse.useAddLayer(map, layer, props)
    provide('vaLayer', layer)
    provide('vaMapImageLayer', layer)
    
   
    emit('load', { view, layer })
    return {
    }
  },
})
</script>
<template>
  <slot></slot>

  <VaLayerWhen>
    <template #default="e">
      <VaSublayersProvider>
        <slot name="when" v-bind="e"></slot>
      </VaSublayersProvider>
    </template>
  </VaLayerWhen>
</template>
