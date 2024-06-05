<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VaWebTileLayer, __VaWebTileLayer } from '@vuesri-core/components/web-tile-layer'
import { useView } from '@vuesri-core/composables'
export default defineComponent({
  name: 'VaSupmapZxyTileImage',
  components: {
    VaWebTileLayer
  },
  emits,
  props,
  setup (props, { emit }) {
    const view = useView()
    const baseLayer = view.map.basemap.baseLayers.getItemAt(0) as __esri.TileLayer
    // https://iserver.supermap.io/iserver/services/map-china400/rest/maps/China/zxyTileImage.png
    const defaultOptions:__VaWebTileLayer.DefaultOptions = {
      urlTemplate: 'https://iserver.supermap.io/iserver/services/map-china400/rest/maps/China/zxyTileImage.png?z={level}&x={col}&y={row}',

      tileInfo: baseLayer.tileInfo,
      spatialReference: baseLayer.spatialReference,
    }
    return {
      defaultOptions
    }
  },
})
</script>
<template>
  <VaWebTileLayer
    :defaultOptions="defaultOptions"
  ></VaWebTileLayer>
</template>
