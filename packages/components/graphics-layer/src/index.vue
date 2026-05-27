<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, watchEffect } from 'vue'
import { useView } from '@vuesri-core/shared/use'
import { GraphicsLayer, Map } from '@vuesri-core/arcgis'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { VaLayerHitEvents, _VaLayerHitEventsCtx } from '@vuesri-core/components/layer-hit-events'
import type Graphic from '@arcgis/core/Graphic'
import type Collection from '@arcgis/core/core/Collection'

export default defineComponent({
  name: 'VaGraphicsLayer',
  components: {
    VaLayerHitEvents,
  },
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const map = view.map as Map
    const eventsOnEmits = _VaLayerHitEventsCtx.createOnEmits(emit)
    // core
    const layer = new GraphicsLayer({
      ...props.defaultOptions,
    })
    watchEffect(() => {
      layer.graphics = props.graphics as unknown as Collection<Graphic>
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
