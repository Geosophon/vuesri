<script lang="ts" setup>
import { VaTileLayer, __VaTileLayer } from '@vuesri-core/components/tile-layer'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { shallowRef } from 'vue'
import { lods } from './lods'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import type SceneView from "@arcgis/core/views/SceneView";
import type { TileInfoProperties } from "@arcgis/core/layers/support/TileInfo";

const tileInfo = shallowRef({
  lods: lods,
  origin: {
    x: -180,
    y: 90,
  },
  spatialReference: {
    wkid: 4326,
  },
  size: [256, 256],
  dpi: 96,
  
} as TileInfoProperties)

const layerLoad:__VaTileLayer.OnLoad = async (e) => {
  const view = e.view as SceneView
  const layer = e.layer
  await layer.when()
  view.goTo(layer.fullExtent)
}
</script>
<template>
  <VaSceneView>

    <VaTdtBasemap
      :type="'vec_c'"
      :spatial-reference="tileInfo.spatialReference"
      :web-tile-layer-options="{
        tileInfo: tileInfo
      }"
    >
    </VaTdtBasemap>
  

    <VaTileLayer 
      :url="'http://t1.zjsophon.com:14000/arcgis/rest/services/ZHNLW/ZHNLWYX_20231020/MapServer'"
      @load="layerLoad"
      :defaultOptions="{
        tileInfo: tileInfo
      }"
    >
      
    </VaTileLayer>


    
 
  </VaSceneView>
</template>
