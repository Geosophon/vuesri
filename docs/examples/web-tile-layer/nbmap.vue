<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { VaTdtWebTileLayer } from '@vuesri-core/components/tdt-web-tile-layer'
import NbLayer from './nbLayer.vue'




</script>
<template>
  <VaSceneView
    :default-options="{
      center: [121, 29],
      zoom: 8,
    }"
  >
    <VaBasemap>
      <VaTdtWebTileLayer
        :orphan="true"
      >
        <VaBasemapBaseLayers />
      </VaTdtWebTileLayer>
    </VaBasemap>

    <NbLayer></NbLayer>
  </VaSceneView>
</template>
