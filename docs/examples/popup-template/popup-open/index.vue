<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaSkyBasemap } from '@vuesri-core/components/sky-basemap'
import { VaServerFeatureLayer, __VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'

import { SimpleRenderer, SimpleMarkerSymbol } from '@vuesri-core/arcgis'
import { VaPopupTemplate } from '@vuesri-core/components/popup-template'
import FormVue from './form.vue'
import CoreVue from './core.vue'
import { ref } from 'vue'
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
const formData = ref({})
</script>
<template>
<VaSceneView>
  <VaSkyBasemap :type="'vec_w'" :spatial-reference="{ wkid: 3857 }"></VaSkyBasemap>
  <VaServerFeatureLayer 
    :renderer="renderer"
    :cursor="'pointer'"
    :url="'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0'"
    @load="layerLoad"
    @click="layerClick"
  >
    <VaPopupTemplate>
      <template #default="{ attributes }">
        <div>{{ attributes.ObjectId }}</div>
      </template>
    </VaPopupTemplate>
    <CoreVue :data="formData"></CoreVue>
  </VaServerFeatureLayer>

  <template #before>
    <FormVue 
      @go="formData = {...$event}"
    ></FormVue>
  </template>

</VaSceneView>
</template>
