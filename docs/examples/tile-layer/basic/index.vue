<script lang="ts" setup>
import { VaTileLayer, __VaTileLayer } from '@vuesri-core/components/tile-layer'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import type SceneView from "@arcgis/core/views/SceneView";

const layerLoad:__VaTileLayer.OnLoad = async (e) => {
  const view = e.view as SceneView
  const layer = e.layer
  await layer.when()
  view.goTo(layer.fullExtent)
}
</script>
<template>
  <VaSceneView>
    <VaTdtBasemap :type="'vec_w'"
      :spatialReference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>
    <!-- http://119.3.132.67:6080/arcgis/rest/services/YJKC/yjkc_xmyx_20210325/MapServer -->
    <!-- http://116.63.63.191:6080/arcgis/rest/services/SBWB/NB_DT3857/MapServer -->
    <VaTileLayer :url="'http://119.3.132.67:6080/arcgis/rest/services/YJKC/yjkc_xmyx_20210325/MapServer'"
      @load="layerLoad"
    ></VaTileLayer>
  </VaSceneView>
</template>
