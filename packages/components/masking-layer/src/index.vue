<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, watchEffect } from 'vue'
import { MaskingLayer } from './MaskingLayer'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { useView } from '@vuesri-core/shared/use'
import type SpatialReference from '@arcgis/core/geometry/SpatialReference'
import type Geometry from '@arcgis/core/geometry/Geometry'
import type TileLayer from '@arcgis/core/layers/TileLayer'

export default defineComponent({
  name: 'VaMaskingLayer',
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const map = view.map
    const baseLayer = view.map.basemap.baseLayers.getItemAt(0) as TileLayer
    // core
    const layer = new MaskingLayer({
      color: props.color,
      distance: props.distance,
      geometry: props.geometry,
    })
    watchEffect(() => {
      layer.geometry = props.geometry as Geometry
      if (props.geometry && !props.geometry.spatialReference) {
        view.when(() => {
          layer.geometry.spatialReference = (props.spatialReference || view.spatialReference) as SpatialReference
        })
      }
    })
    watchEffect(() => {
      layer.color = props.color
    })
    watchEffect(() => {
      layer.distance = props.distance
    })
    
    watchEffect(() => {

      view.when(() => {
        layer.tileInfo = props.tileInfo ? props.tileInfo : baseLayer.tileInfo
      })
      // layer.tileInfo = props.tileInfo
    }) 

    _VaLayerUse.useSetLayerOptions(layer, props)
    _VaLayerUse.useAddLayer(map, layer, props)

    emit('load', { view, layer })
    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
