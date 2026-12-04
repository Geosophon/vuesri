<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'


// 注释
const wmtsUrl = 'https://t0.tianditu.gov.cn/cva_c/wmts'

// V20240130-000001-P0
</script>
<template>
  <VaMapView>
    <!-- 作为底图 -->
    <VaBasemap>
      <VaWmtsLayer 
        :url="'https://t0.tianditu.gov.cn/vec_c/wmts'" 
        :orphan="true"
        :custom-parameters="{
          tk: 'f0175927031c1e12cb804b0c3b8cce4d',
        }"
      >
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaWmtsLayer>
    </VaBasemap>


    <!-- 作为图层 -->
    <VaWmtsLayer 
      :url="wmtsUrl" 
      :custom-parameters="{
        tk: 'f0175927031c1e12cb804b0c3b8cce4d',
      }"
    ></VaWmtsLayer>
  </VaMapView>
</template>