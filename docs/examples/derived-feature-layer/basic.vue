<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaSkyBasemap } from '@vuesri-core/components/sky-basemap'
import { VaServerFeatureLayer, __VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'

import { VaDerivedFeatureLayer } from '@vuesri-core/components/derived-feature-layer'

import { SimpleRenderer, SimpleMarkerSymbol } from '@vuesri-core/arcgis'
import type SceneView from "@arcgis/core/views/SceneView";

const layerLoad:__VaServerFeatureLayer.OnLoad = async (e) => {
  const view = e.view as SceneView
  await e.layer.when()
  view.goTo(e.layer.fullExtent)
}
const layerClick:__VaServerFeatureLayer.OnClick = async (e) => {
  const { result } = e
  if (result) {
    console.log(result)
  }
}
const renderer = new SimpleRenderer({
  symbol: new SimpleMarkerSymbol({
    size: 10,
    color: 'green',
  }),
})
</script>
<template>
<VaSceneView>
  <VaSkyBasemap :type="'vec_w'" :spatial-reference="{ wkid: 3857 }"></VaSkyBasemap>
  <VaServerFeatureLayer 
    :orphan="true"
    :renderer="renderer"
    :url="'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0'"
    @load="layerLoad"

  >

    <VaDerivedFeatureLayer :query="{
      where: `State = 'ND'`,
      outFields: ['*'],
    
    }"
      :cursor="'pointer'"
      @click="layerClick"
    >

    </VaDerivedFeatureLayer>
  </VaServerFeatureLayer>
</VaSceneView>
</template>
