<script lang="ts">
import { props, emits  } from './ctx'
import { defineComponent, provide, watchEffect } from 'vue'
import { useView } from '@vuesri-core/shared/use'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { GeoJSONLayer } from '@vuesri-core/arcgis'
import { VaLayerHitEvents, _VaLayerHitEventsCtx } from '@vuesri-core/components/layer-hit-events'
import { sMitter } from '@vuesri-core/shared/symbol'
import mitt from 'mitt'
export default defineComponent({
  name: 'VaGeojsonLayer',
  components: {
    VaLayerHitEvents,
  },
  props,
  emits,

  setup (props, { emit }) {
    const view = useView()
    const map = view.map
    const layerEventsOnEmits = _VaLayerHitEventsCtx.createOnEmits(emit)
    // core
    const layer = new GeoJSONLayer({
      ...props.defaultOptions,
    })

    // https://developers.arcgis.com/javascript/latest/sample-code/sandbox/?sample=layers-geojson-refresh
    // [TODO] emit change 信息 
    layer[sMitter] = mitt()

    _VaLayerUse.useSetLayerOptions(layer, props)

    watchEffect(() => {
      layer.geometryType = props.geometryType
    })
    watchEffect(() => {
      layer.url = props.url
      
      layer.refresh()
    })
    watchEffect(() => {
      if (props.renderer === undefined) return
      layer.renderer = props.renderer
    })
    watchEffect(() => {
      layer.definitionExpression = props.definitionExpression
    })

    _VaLayerUse.useAddLayer(map, layer, props)

    emit('load', { view, layer })
    provide('vaLayer', layer)
    provide('vaGeojsonLayer', layer)
    return {
      layerEventsOnEmits,
    }
  },
})
</script>
<template>
  <VaLayerHitEvents
    v-on="layerEventsOnEmits"
  ></VaLayerHitEvents>
  <slot></slot>
</template>
