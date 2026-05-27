<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { Map } from '@vuesri-core/arcgis'
import type { MapViewProperties } from "@arcgis/core/views/MapView";
import type arcgisCoreMap from "@arcgis/core/Map";

const map:arcgisCoreMap = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: MapViewProperties = {
  map,
  center: [-109.254161, 44.920980],
  zoom: 18,
}
</script>
<template>
  <VaMapView
    class="demo-map-view"
    :default-options="defaultOptions"
  ></VaMapView>
</template>
