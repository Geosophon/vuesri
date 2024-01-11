<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, watchEffect } from 'vue'
import { useView } from '@vuesri-core/shared/use'
import { GraphicsLayer } from '@vuesri-core/arcgis'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { VaLayerHitEvents, _VaLayerHitEventsCtx } from '@vuesri-core/components/layer-hit-events'

export default defineComponent({
  name: 'VaGraphicsLayer',
  components: {
    VaLayerHitEvents,
  },
  emits,
  props,
  setup (props, { emit }) {
    const view = useView()
    const map = view.map
    const eventsOnEmits = _VaLayerHitEventsCtx.createOnEmits(emit)
    // core
    const layer = new GraphicsLayer({
      ...props.defaultOptions,
    })
    watchEffect(() => {
      layer.graphics = props.graphics as unknown as __esri.Collection<__esri.Graphic>
    })
    _VaLayerUse.useSetLayerOptions(layer, props)
    _VaLayerUse.useAddLayer(map, layer, props)

    provide('vaLayer', layer)
    provide('vaGraphicsLayer', layer)

    emit('load', { view, layer })
    return {
      eventsOnEmits,
    }
  },
})
</script>
<template>
  <VaLayerHitEvents
    v-on="eventsOnEmits"
  ></VaLayerHitEvents>
  <slot></slot>
</template>
