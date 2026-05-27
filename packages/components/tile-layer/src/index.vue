<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, watchEffect } from 'vue'
import { useView } from '@vuesri-core/shared/use'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { VaSublayersProvider } from '@vuesri-core/components/sublayers-provider'
import { TileLayer } from '@vuesri-core/arcgis'
import { VaLayerWhen } from '@vuesri-core/components/layer-when'
export default defineComponent({
  name: 'VaTileLayer',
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
    const layer = new TileLayer({
      ...props.defaultOptions,
    })
    watchEffect(() => {
      layer.url = props.url
    })


    _VaLayerUse.useSetLayerOptions(layer, props)
    _VaLayerUse.useAddLayer(map, layer, props)

    provide('vaLayer', layer)
    provide('vaTileLayer', layer)
    emit('load', { view, layer })

    return {}
  },
})
</script>

<template>
  <slot></slot>
  <VaLayerWhen>
    <VaSublayersProvider>
      <slot name="when"></slot>
    </VaSublayersProvider>
  </VaLayerWhen>
</template>
