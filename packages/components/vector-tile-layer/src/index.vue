<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide } from 'vue'
import { VectorTileLayer } from '@vuesri-core/arcgis'
// import type { Style } from 'mapbox-gl'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { useView } from '@vuesri-core/composables'
export default defineComponent({
  name: 'VaVectorTileLayer',
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const map = view.map
    // const baseLayer = view.map.basemap.baseLayers.getItemAt(0) as __esri.TileLayer

    const layer = new VectorTileLayer({
      ...props.defaultOptions,
      // tileInfo: {

      // }
    })

    provide('vaLayer', layer)
  


    _VaLayerUse.useAddLayer(map, layer, props)
    _VaLayerUse.useSetLayerOptions(layer, props)

    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
