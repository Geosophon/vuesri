<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, inject, provide, watchEffect } from 'vue'
import { Cluster3DLayer } from '@vuesri-core/components/cluster-3d-layer'
import { _VaFeatureLayerUse } from '@vuesri-core/components/feature-layer'
import { VaLayerHitEvents, _VaLayerHitEventsCtx } from '@vuesri-core/components/layer-hit-events'
import { useSceneView } from '@vuesri-core/composables'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { GraphicsLayer } from '@vuesri-core/arcgis'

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

    let graphicsLayer = inject('vaGraphicsLayer', null) as unknown as __esri.GraphicsLayer

    if (!graphicsLayer) { // 如果不存在graphicsLayer 则生成一个
      graphicsLayer = new GraphicsLayer()
      view.map.add(graphicsLayer)
    }

    const hitEmits = _VaLayerHitEventsCtx.createOnEmits(emit)


    const layer = new Cluster3DLayer({
      clusterLayer: graphicsLayer,
      view,
      renderer: props.renderer,
      ...props.defaultOptions,
    })

    watchEffect(() => {
      layer.source = props.source as __esri.Collection<__esri.Graphic>
    })

    watchEffect(() => {
      layer.geometryType = props.geometryType
    })
    watchEffect(() => {
      layer.objectIdField = props.objectIdField
    })
    watchEffect(() => {
      layer.fields = props.fields as unknown as __esri.Field[]
    })

    _VaFeatureLayerUse.useSetLayerOptions(layer, props)
    _VaFeatureLayerUse.useSetLayerSpatialReference(view, layer, props)

    _VaLayerUse.useAddLayer(map, layer, props)


    provide('vaLayer', layer)
    provide('vaFeatureLayer', layer)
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
