<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaBasemapToggle } from '@vuesri-core/components/basemap-toggle'
import { TileLayer, Basemap } from '@vuesri-core/arcgis'
import type { BasemapToggleProperties } from "@arcgis/core/widgets/BasemapToggle";
import type { LayerProperties } from "@arcgis/core/layers/Layer";

const baseLayers: LayerProperties[] = [
  new TileLayer({
    url: 'http://116.63.63.191:6080/arcgis/rest/services/SBWB/NB_DT3857/MapServer',
  }),
]
const defaultOptions:BasemapToggleProperties =  {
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
