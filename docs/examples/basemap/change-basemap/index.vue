<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTileLayer } from '@vuesri-core/components/tile-layer'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VkfRadio } from '@vunk/form/components/radio'
import { ref } from 'vue'
import { VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'
const basemapType = ref<'tdt'|'xTile'>('tdt')


</script>
<template>
  <VaSceneView>
    <template #before>
      <VkfRadio
        v-model="basemapType"
        :options="[
          { label: '天地图', value: 'tdt' },
          { label: '自定义', value: 'xTile' }
        ]"
      ></VkfRadio>
    </template>

    <VaTdtBasemap
      v-if="basemapType === 'tdt'"
      :type="'img_w'"
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>

    <VaBasemap v-if="basemapType === 'xTile'">
      <VaTileLayer 
        :orphan="true" 
        :url="'https://services.arcgisonline.com/arcgis/rest/services/Elevation/World_Hillshade/MapServer'"
      >
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaTileLayer>
    </VaBasemap>

    <!-- test layer -->
    <VaServerFeatureLayer 
      :url="'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0'"
    >
    </VaServerFeatureLayer>
  </VaSceneView>
</template>
