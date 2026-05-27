<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { TileLayer } from '@vuesri-core/arcgis'
import type { LayerProperties } from "@arcgis/core/layers/Layer";

const baseLayers: LayerProperties[] = [
  new TileLayer({
    url: 'https://services.arcgisonline.com/arcgis/rest/services/Elevation/World_Hillshade/MapServer',
  }),
]
</script>
<template>
  <VaMapView>
    <VaBasemap :base-layers="baseLayers"></VaBasemap>
  </VaMapView>
</template>
