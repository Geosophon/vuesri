<script lang="ts" setup>
import { VaMapView, VaTdtBasemap } from '@vuesri/core'
const defaultOptions: __esri.MapViewProperties = {
  center: [120, 30],
  zoom: 9,
}
</script>
<template>
  <VaMapView
    style="height: 55vh;"
    :default-options="defaultOptions"
  >
    <VaTdtBasemap />
  </VaMapView>
</template>