<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaBasemapToggle } from '@vuesri-core/components/basemap-toggle'
import { TileLayer, Basemap } from '@vuesri-core/arcgis'
import { demoEnv } from '#e/shared/demo-env'

const baseLayers: __esri.LayerProperties[] = [
  new TileLayer({
    url: `${demoEnv.arcgisServerPub}/arcgis/rest/services/SBWB/NB_DT3857/MapServer`,
  }),
]
const defaultOptions:__esri.BasemapToggleProperties =  {
  nextBasemap: new Basemap({
    baseLayers,
    thumbnailUrl: 'https://www.tianditu.gov.cn/static/map/vec.jpg',
  }),
}
</script>
<template>
  <VaMapView>
    <VaTdtBasemap></VaTdtBasemap>
    <VaBasemapToggle :defaultOptions="defaultOptions"></VaBasemapToggle>
  </VaMapView>
</template>
