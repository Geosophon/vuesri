<script lang="ts" setup>
import { VaTdtWmtsLayer } from '@vuesri-core/components/tdt-wmts-layer'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'

</script>
<template>
<VaSceneView>
  <VaBasemap>
    <VaTdtWmtsLayer 
      :token="'ea84c6c360a5c297f06e8c8c568ea337'" 
      :type="'img_c'" 
      :orphan="true"
    >
      <VaBasemapBaseLayers />
    </VaTdtWmtsLayer>

    <VaTdtWmtsLayer :type="'cia_w'" :orphan="true">
      <VaBasemapBaseLayers />
    </VaTdtWmtsLayer>
    
  </VaBasemap>
  <VaServerFeatureLayer 
    :url="'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0'"
  >
  </VaServerFeatureLayer>
</VaSceneView>
</template>
