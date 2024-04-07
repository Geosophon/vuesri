<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, watchEffect } from 'vue'
import { Cluster3DLayer } from '@vuesri-core/components/cluster-3d-layer'
import { VaLayerHitEvents, _VaLayerHitEventsCtx } from '@vuesri-core/components/layer-hit-events'
import { useSceneView } from '@vuesri-core/composables'
import { _VaLayerUse } from '@vuesri-core/components/layer'

export default defineComponent({
  name: 'VaCluster3dLayer',
  components: {
    VaLayerHitEvents,
  },
  props,
  emits,
  setup (props, { emit }) {
    const view = useSceneView()
    const map = view.map
    const hitEmits = _VaLayerHitEventsCtx.createOnEmits(emit)

    const layer = new Cluster3DLayer({
      ...props.defaultOptions,
    })

    watchEffect(() => {
      layer.source = props.source 
    })



    _VaLayerUse.useAddLayer(map, layer, props)

    provide('vaLayer', layer)
    provide('vaGraphicsLayer', layer)
    provide('vaCluster3dLayer', layer)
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
