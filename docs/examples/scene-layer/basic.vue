<script lang="ts" setup>
import { VaSceneView, __VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaSceneLayer, __VaSceneLayer } from '@vuesri-core/components/scene-layer'
import type SceneView from "@arcgis/core/views/SceneView";

const layerLoad:__VaSceneLayer.OnLoad = async (e) => {
  await e.layer.when()
  const view = e.view as SceneView

  view.goTo(
    e.layer.fullExtent,
    {
      duration: 2000,
    },
  )

}

const viewLoad: __VaSceneView.OnLoad = async (e) => {
  const view = e.view
  await view.when()
  const map = view.map
  map.ground.opacity = 0.5
  map.ground.navigationConstraint = {
    type: 'none',
  }

}

const layerClick = (e: __VaSceneLayer.ClickEvent) => {
  console.log(e.result, 'layerClick')
} 

</script>
<template>
  <VaSceneView @load="viewLoad">
    <VaTdtBasemap 
      :type="'vec_w'"
      :anno="false" 
  
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>



    <VaSceneLayer 
      :url="'https://services2.arcgis.com/cFEFS0EWrhfDeVw9/arcgis/rest/services/NYC_Utilities_Water_Main/SceneServer'"
      :default-options="{
        popupEnabled: false
      }"
      :cursor="'pointer'"
      @load="layerLoad"
      @click="layerClick"
    >
    </VaSceneLayer>
  </VaSceneView>
</template>
