<script lang="ts" setup>
import { VaWebTileLayer, __VaWebTileLayer } from '@vuesri-core/components/web-tile-layer'
import { useView } from '@vuesri/core'
import type TileLayer from "@arcgis/core/layers/TileLayer";

const view = useView()
const baseLayer = view.map.basemap.baseLayers.getItemAt(0) as TileLayer

// https://www.nbmap.gov.cn/wmts/nbemapyzsHB 
const nbOptions: __VaWebTileLayer.DefaultOptions = {
  urlTemplate: `https://www.nbmap.gov.cn/wmts/nbrmap202111` +
              `?service=WMTS&request=GetTile&version=1.0.0&layer=0&style=default` +
              `&tileMatrixSet=c&format=tiles&height=256&width=256&token=sy-8e74552f-0433-4682-a226-fe238d2e82ad` +
              `&tilecol={col}&tilerow={row}&tilematrix={level}`,
  tileInfo: baseLayer.tileInfo,
  spatialReference: baseLayer.spatialReference,
  fullExtent: baseLayer.fullExtent,
}

</script>
<template>
  <VaWebTileLayer 
    :default-options="nbOptions" 
    v-bind="$attrs"
  >
  </VaWebTileLayer>
</template>
