<script lang="ts" setup>
import { VaViewWhen } from '@vuesri-core/components/view-when'
import { VaMapView } from '@vuesri-core/components/map-view'
import { Map } from '@vuesri-core/arcgis' 
import SubNode from './sub-node.vue'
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
  <VaMapView :defaultOptions="defaultOptions">
    <template #before>
      <VaViewWhen>
        <SubNode></SubNode>
      </VaViewWhen>
    </template>
  </VaMapView>
</template>
