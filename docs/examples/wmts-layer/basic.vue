<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
const zjzwfwUrl = 'https://ditu.zjzwfw.gov.cn:443/services/wmts/imgmap/default/oss?request=GetCapabilities'

</script>
<template>
  <VaMapView>
    <VaBasemap>
      <VaWmtsLayer 
        :url="'https://t0.tianditu.gov.cn/vec_c/esri/wmts'" 
        :orphan="true"
        :customParameters="{
          tk: 'f0175927031c1e12cb804b0c3b8cce4d',
        }"
      >
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaWmtsLayer>
    </VaBasemap>

    <VaWmtsLayer 
      :url="zjzwfwUrl" 
      :title="'zjzwfwUrl'"
      :customParameters="{
        token: '5be9aa55-9667-4e48-8261-629248b21cdf',
      }"
    >
    </VaWmtsLayer>
  </VaMapView>
</template>