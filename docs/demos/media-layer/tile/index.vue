<script lang="ts" setup>

import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import JpgLayer from './jpg-layer.vue'


</script>
<template>
  <VaMapView>
    <VaTdtBasemap></VaTdtBasemap>
    <JpgLayer></JpgLayer>
  </VaMapView>
</template>
