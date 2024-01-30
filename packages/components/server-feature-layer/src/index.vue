<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, watchEffect } from 'vue'
import { VaLayerHitEvents, _VaLayerHitEventsCtx } from '@vuesri-core/components/layer-hit-events'
import { useView } from '@vuesri-core/shared/use'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { _VaFeatureLayerUse } from '@vuesri-core/components/feature-layer'
import { FeatureLayer } from '@vuesri-core/arcgis'
import { sMitter } from '@vuesri-core/shared/symbol'
import mitt from 'mitt'

export default defineComponent({
  name: 'VaServerFeatureLayer',
  components: {
    VaLayerHitEvents,
  },
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const map = view.map
    const hitEmits = _VaLayerHitEventsCtx.createOnEmits(emit)
    // core
    const layer = new FeatureLayer({
      ...props.defaultOptions,
    })
    layer[sMitter] = mitt()
    
    watchEffect(() => {
      layer.url = props.url
    })
    watchEffect(() => {
      props.layerId && (layer.layerId = props.layerId)
    })
    
    _VaFeatureLayerUse.useSetLayerOptions(layer, props)
    _VaFeatureLayerUse.useSetLayerSpatialReference(view, layer, props)
    _VaLayerUse.useAddLayer(map, layer, props)

    provide('vaLayer', layer)
    provide('vaFeatureLayer', layer)
    emit('load', { view, layer })
    return {
      hitEmits,
    }
  },
})
</script>
<template>
  <VaLayerHitEvents 
    v-on="hitEmits"
  ></VaLayerHitEvents>
  <slot></slot>
</template>
