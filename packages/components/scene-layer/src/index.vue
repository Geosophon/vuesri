<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, watchEffect } from 'vue'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { useSceneView } from '@vuesri-core/shared/use'
import { SceneLayer } from '@vuesri-core/arcgis'
import { VaLayerHitEvents, _VaLayerHitEventsCtx } from '@vuesri-core/components/layer-hit-events'

export default defineComponent({
  name: 'VaSceneLayer',
  components: {
    VaLayerHitEvents,
  },
  emits,
  props,
  setup (props, { emit }) {
    const hitEmits = _VaLayerHitEventsCtx.createOnEmits(emit)

    const view = useSceneView()
    const map = view.map
    const layer = new SceneLayer({
      url: props.url,
      ...props.defaultOptions,
    })

    watchEffect(() => {
      layer.url = props.url
    })

    _VaLayerUse.useAddLayer(map, layer, props)
    _VaLayerUse.useSetLayerOptions(layer, props)

    provide('vaSceneLayer', layer)
    provide('vaLayer', layer)
    emit('load', { 
      layer,
      view,
    })

    return {
      hitEmits,
    }
  },
})
</script>
<template>
  <VaLayerHitEvents
    v-on="hitEmits"
  >
  </VaLayerHitEvents>
  <slot></slot>
</template>
