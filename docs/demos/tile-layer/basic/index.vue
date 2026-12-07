<script lang="ts" setup>
import { VaTileLayer, __VaTileLayer } from '@vuesri-core/components/tile-layer'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { demoEnv } from '#e/shared/demo-env'

const layerLoad:__VaTileLayer.OnLoad = async (e) => {
  const view = e.view as __esri.SceneView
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
    <!-- https://demo.invalid/arcgis/rest/services/YJKC/yjkc_xmyx_20210325/MapServer -->
    <!-- https://demo.invalid/arcgis/rest/services/SBWB/NB_DT3857/MapServer -->
    <VaTileLayer :url="`${demoEnv.arcgisServerPub2}/arcgis/rest/services/YJKC/yjkc_xmyx_20210325/MapServer`"
      @load="layerLoad"
    ></VaTileLayer>
  </VaSceneView>
</template>
