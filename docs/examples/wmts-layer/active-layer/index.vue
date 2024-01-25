<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'


</script>
<template>
  <VaMapView>
    <!-- 作为底图 -->
    <VaBasemap>
      <VaWmtsLayer 
        :url="'https://www.ign.es/wmts/ign-base'" 
        :orphan="true"
        :service-mode="'KVP'"
        :active-layer="{
          id: 'IGNBase-gris',
        }"
      >
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaWmtsLayer>
    </VaBasemap>
  </VaMapView>
</template>