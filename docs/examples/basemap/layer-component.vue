<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTileLayer } from '@vuesri-core/components/tile-layer'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
</script>
<template>
  <VaSceneView>
    <VaBasemap>

      <!-- 设置图层待挂载 -->
      <VaTileLayer 
        :orphan="true" 
        :url="'http://116.63.63.191:6080/arcgis/rest/services/SBWB/NB_DT3857/MapServer'"
      >
        <!-- 使用插件挂载到 basemap.baselayers  -->
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaTileLayer>

    </VaBasemap>
  </VaSceneView>
</template>
