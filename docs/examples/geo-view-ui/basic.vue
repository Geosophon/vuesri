<script lang="ts" setup>
import { VaGeoViewUi } from '@vuesri-core/components/geo-view-ui'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { Point } from '@vuesri-core/arcgis'

const point = new Point({
  longitude: 120,
  latitude: 30,
})
</script>
<template>
<VaMapView>
  <VaTdtBasemap :type="'vec_c'"></VaTdtBasemap>
  <VaGeoViewUi :geometry="point" class="abc">
    GeoViewUi
  </VaGeoViewUi>
</VaMapView>
</template>
