<script lang="ts" setup>
import { VaTdtWmtsLayer } from '@vuesri-core/components/tdt-wmts-layer'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'

</script>
<template>
  <VaMapView>
    <VaBasemap>
      <!-- 影像 -->
      <VaTdtWmtsLayer 
        :token="'ea84c6c360a5c297f06e8c8c568ea337'" 
        :type="'img_c'" 
        :orphan="true" 
      >
        <VaBasemapBaseLayers />
      </VaTdtWmtsLayer>

      <!-- 注记 -->
      <VaTdtWmtsLayer
        :type="'cia_c'"
        :orphan="true"
        :token="'ea84c6c360a5c297f06e8c8c568ea337'"
      >
        <VaBasemapBaseLayers />
      </VaTdtWmtsLayer>
    </VaBasemap>
    <VaServerFeatureLayer 
      :url="'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0'"
    >
    </VaServerFeatureLayer>
  </VaMapView>
</template>
