<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, watchEffect, watch } from 'vue'
import { WFSLayer } from '@vuesri-core/arcgis'
import { VaLayerHitEvents, _VaLayerHitEventsCtx } from '@vuesri-core/components/layer-hit-events'
import { _VaFeatureLayerUse } from '@vuesri-core/components/feature-layer'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { useView } from '@vuesri-core/composables'
export default defineComponent({
  name: 'VaWfsLayer',
  components: {
    VaLayerHitEvents,
  },
  emits,
  props,
  setup (props, { emit }) {
    const view = useView()
    const map = view.map
    const hitEmits = _VaLayerHitEventsCtx.createOnEmits(emit)

    const layer = props.wfsLayerInfo ? WFSLayer.fromWFSLayerInfo(
      props.wfsLayerInfo,
    ) : new WFSLayer({
      ...props.defaultOptions,
    })
    
    _VaFeatureLayerUse.useSetLayerOptions(layer, props)
    watchEffect(() => {
      props.url && (layer.url = props.url)
    })
    watchEffect(() => {
      props.name && (layer.name = props.name)
    })
    watchEffect(() => {
      props.namespaceUri && (layer.namespaceUri = props.namespaceUri)
    })
    watchEffect(() => { 
      props.geometryType && (layer.geometryType = props.geometryType)
    })

    watch(() =>  ({...props.customParameters}), () => {
      layer.customParameters = props.customParameters
      layer.refresh()
    })

    _VaFeatureLayerUse.useSetLayerSpatialReference(view,layer, props)
    
    _VaLayerUse.useAddLayer(map, layer, props)
   
    provide('vaLayer', layer)
    provide('vaWfsLayer', layer)

    emit('load', {
      view,
      layer,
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
