<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapToggle } from '@vuesri-core/components/basemap-toggle'
import { VaBasemapToggleNextBasemap } from '@vuesri-core/components/basemap-toggle-next-basemap'
import { VaTileLayer } from '@vuesri-core/components/tile-layer'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { demoEnv } from '#e/shared/demo-env'


</script>
<template>
<VaSceneView :defaultOptions="{
  center: [121, 29],
  zoom: 7,
}">
  <VaTdtBasemap :type="'img_w'" :spatialReference="{
    wkid: 3857
  }"></VaTdtBasemap>
  
  <VaBasemapToggle>
    <!-- 设置Basemap为orphan -->
    <VaBasemap  :orphan="true" :thumbnailUrl="'https://neimenggu.tianditu.gov.cn/static/map/vec.jpg'">

      <!-- 使用插件将basemap插入到basemapToggle.nextBasemap -->
      <VaBasemapToggleNextBasemap></VaBasemapToggleNextBasemap>


      <!-- 设置图层待挂载 -->
      <VaTileLayer 
        :orphan="true" 
        :url="`${demoEnv.arcgisServerPub}/arcgis/rest/services/SBWB/NB_DT3857/MapServer`"
      >
        <!-- 使用插件挂载到 basemap.baselayers  -->
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaTileLayer>

    </VaBasemap>
  </VaBasemapToggle>

</VaSceneView>

</template>
