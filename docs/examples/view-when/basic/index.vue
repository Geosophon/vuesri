<script lang="ts" setup>
import { VaViewWhen } from '@vuesri-core/components/view-when'
import { VaMapView } from '@vuesri-core/components/map-view'
import { Map } from '@vuesri-core/arcgis' 
import SubNode from './sub-node.vue'
const map:__esri.Map = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: __esri.MapViewProperties = {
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
