<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaSkyBasemap } from '@vuesri-core/components/sky-basemap'
import { VaServerFeatureLayer, __VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'
import { SimpleRenderer, SimpleMarkerSymbol } from '@vuesri-core/arcgis'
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
const definitionExpression = ref('1=1')
</script>
<template>
  <VaSceneView>
    <template #before>
      <p>
        <ElButton @click="definitionExpression = `Park = 'Big Bend National Park'`">
          park
        </ElButton>
        <ElButton @click="definitionExpression = `1=1`">
          1=1
        </ElButton>
      </p>
    </template>
    <VaSkyBasemap
      :type="'vec_w'"
      :spatial-reference="{ wkid: 3857 }"
    ></VaSkyBasemap>
    <VaServerFeatureLayer 

      :definition-expression="definitionExpression"
      :renderer="renderer"
      :cursor="'pointer'"
      :url="'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0'"
      @load="layerLoad"
      @click="layerClick"
    >
    </VaServerFeatureLayer>
  </VaSceneView>
</template>
