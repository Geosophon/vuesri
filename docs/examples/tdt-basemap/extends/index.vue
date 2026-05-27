<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { levelToScale, lods } from '@vuesri-core/shared/config/tile-info/4490'
import ZjBaseLayer from './ZjBaseLayer.vue'
import NbBaseLayer from './NbBaseLayer.vue'
import type LOD from "@arcgis/core/layers/support/LOD";
import type { MapViewProperties } from "@arcgis/core/views/MapView";

const defaultOptions:MapViewProperties = {
  center: [121.5, 29.9],
  scale: levelToScale[10],
  constraints: {
    // 设置切片层级 2 => 20
    lods: lods.slice(2) as unknown as LOD[],
  },
}
</script>
<template>
<VaMapView :default-options="defaultOptions">
  <!-- 天地图 层级 2 => 10 -->
  <VaTdtBasemap 
    :type="'vec_c'" 
    :min-scale="levelToScale[2]" 
    :max-scale="levelToScale[10]" 
    :spatial-reference="{ wkid: 4326 }"
  >
    <!-- 浙江wmts 11 => 18 -->
    <ZjBaseLayer
      :min-scale="levelToScale[11]" 
      :max-scale="levelToScale[18]"
    ></ZjBaseLayer>
     <!-- 宁波标注图层 wmts 11 => 20 -->
    <NbBaseLayer
      :min-scale="levelToScale[11]" 
      :max-scale="levelToScale[20]"
    ></NbBaseLayer>
  </VaTdtBasemap>
</VaMapView>
</template>
