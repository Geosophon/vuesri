<script lang="ts">
import { defineComponent } from 'vue'
import { VaWebTileLayer, __VaWebTileLayer } from '@vuesri-core/components/web-tile-layer'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { levelToScale } from '@vuesri-core/shared/config/tile-info/4490'
import { useView } from '@vuesri-core/composables'
import type TileLayer from "@arcgis/core/layers/TileLayer";

export default defineComponent({
  inheritAttrs: false,
  components: {
    VaWebTileLayer,
    VaBasemapBaseLayers,
  },
  setup () {
    const view = useView()
    const baseLayer = view.map.basemap.baseLayers.getItemAt(0) as TileLayer
    const defaultOptions:__VaWebTileLayer.DefaultOptions = {
      title: 'zjLayer',
      urlTemplate: `https://ditu.zjzwfw.gov.cn/services/wmts/emap_lab/default/oss`
        + `?service=WMTS&request=GetTile&version=1.0.0&layer=TDT_ZJEMAPANNO&style=default` 
        + `&tileMatrixSet=c&format=tiles&height=256&width=256&token=2c92920471b56e640171be7537bd0074`
        + `&tilecol={col}&tilerow={row}&tilematrix={level}`,
      tileInfo: baseLayer.tileInfo,
      spatialReference: baseLayer.spatialReference,
    }
    return {
      defaultOptions,
      levelToScale,
    }
  },
})
</script>
<template>
  <VaWebTileLayer 
    :defaultOptions="defaultOptions" 
    :orphan="true" 
    v-bind="$attrs"
  >
    <VaBasemapBaseLayers />
  </VaWebTileLayer>
</template>
