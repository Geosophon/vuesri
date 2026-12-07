<script lang="ts" setup>
import { VaWebTileLayer, __VaWebTileLayer } from '@vuesri-core/components/web-tile-layer'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { lods } from '@vuesri-core/shared/config/tile-info/4490'
import { demoEnv } from '#e/shared/demo-env'

const type = 'vec_c' as 'img_c'|'vec_c'|'ter_c'|'img_w'|'vec_w'|'ter_w'

const baseTypeInfo = type.split('_')
const baseLayer = baseTypeInfo[0] as 'img'|'vec'|'ter'
const typeSR = baseTypeInfo[1] as 'w'|'c'
const subDomains = ['t0', 't1', 't2', 't3', 't4', 't5', 't6', 't7']

const spatialReference = {
  wkid: 4490,
}
const defaultOptions:__VaWebTileLayer.DefaultOptions = {
  subDomains,
  urlTemplate: `https://{subDomain}.tianditu.gov.cn`
    + `/${type}/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0`
    + `&LAYER=${baseLayer}&STYLE=default`
    + `&TILEMATRIXSET=${typeSR}&FORMAT=tiles&TILEMATRIX={level}&TILEROW={row}&TILECOL={col}`
    + `&tk=${demoEnv.tdtTk}`,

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
  zoom: 1,
  center: [121, 29]
}">
  <VaBasemap>
    <VaWebTileLayer :default-options="defaultOptions" :orphan="true">
      <VaBasemapBaseLayers />
    </VaWebTileLayer>
  </VaBasemap>
</VaMapView>
</template>
