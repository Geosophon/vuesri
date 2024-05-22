<script lang="ts" setup>
import { VaTdtWebTileLayer } from '@vuesri-core/components/tdt-web-tile-layer'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'

</script>
<template>
<VaMapView>
  <VaBasemap>
    <VaTdtWebTileLayer :type="'img_c'" :orphan="true">
      <VaBasemapBaseLayers />
    </VaTdtWebTileLayer>

    <VaTdtWebTileLayer :type="'cia_c'" :orphan="true">
      <VaBasemapBaseLayers />
    </VaTdtWebTileLayer>
  </VaBasemap>
</VaMapView>
</template>
