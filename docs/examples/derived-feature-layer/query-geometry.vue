<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaSkyBasemap } from '@vuesri-core/components/sky-basemap'
import { VaServerFeatureLayer, __VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'

import { VaDerivedFeatureLayer } from '@vuesri-core/components/derived-feature-layer'
import { VaSketch } from '@vuesri-core/components/sketch'
import { shallowRef } from 'vue'
import { SimpleRenderer, SimpleMarkerSymbol } from '@vuesri-core/arcgis'
import type SceneView from "@arcgis/core/views/SceneView";
import type Graphic from "@arcgis/core/Graphic";

const graphics = shallowRef<Graphic[]>([])
const layerLoad:__VaServerFeatureLayer.OnLoad = async (e) => {
  const view = e.view as SceneView
  await e.layer.when()
  view.goTo(e.layer.fullExtent)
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
  <VaSketch
    v-model="graphics"
    :multiple="false"
    :availableCreatureTools="['rectangle']"
  ></VaSketch>
  <VaServerFeatureLayer 
    :orphan="true"
    :renderer="renderer"
    :url="'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0'"
    @load="layerLoad"

  >

    <VaDerivedFeatureLayer :query="{
      outFields: ['*'],
      geometry: graphics[0]?.geometry,
    }"
      :cursor="'pointer'"
    >

    </VaDerivedFeatureLayer>
  </VaServerFeatureLayer>

  <template #after>
    graphics.geometry: {{ graphics.map(item => item.geometry) }}
  </template>
</VaSceneView>
</template>
