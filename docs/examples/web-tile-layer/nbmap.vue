<script lang="ts" setup>
import { VaWebTileLayer, __VaWebTileLayer } from '@vuesri-core/components/web-tile-layer'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { lods } from '@vuesri-core/shared/config/tile-info/4490'

const spatialReference = {
  wkid: 4490,
}
// https://www.nbmap.gov.cn/wmts/nbemapyzsHB 
const nbOptions: __VaWebTileLayer.DefaultOptions = {
  urlTemplate: `https://www.nbmap.gov.cn/wmts/nbrmap202206` +
              `?service=WMTS&request=GetTile&version=1.0.0&layer=0&style=default` +
              `&tileMatrixSet=default&format=tiles&height=256&width=256&token=sy-8e74552f-0433-4682-a226-fe238d2e82ad` +
              `&tilecol={col}&tilerow={row}&tilematrix={level}`,
  tileInfo: {
    lods: lods.slice(1, 19),
    origin: {
      x: -180,
      y: 90,
    },
  
    spatialReference,
  },
  spatialReference,
}

</script>
<template>
<VaMapView :defaultOptions="{
  center: [121, 29],
  zoom: 8,
}">
  <VaBasemap>
    <VaWebTileLayer :default-options="nbOptions" :orphan="true">
      <VaBasemapBaseLayers />
    </VaWebTileLayer>
  </VaBasemap>

</VaMapView>
</template>
