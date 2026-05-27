<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaSkyBasemap } from '@vuesri-core/components/sky-basemap'
import { VaServerFeatureLayer, __VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'
import { VaFeaturePopupLayer } from '@vuesri-core/components/feature-popup-layer'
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

</script>
<template>
  <VaSceneView>
    <VaSkyBasemap
      :type="'vec_w'"
      :spatial-reference="{ wkid: 3857 }"
    ></VaSkyBasemap>
    <VaServerFeatureLayer 
      :cursor="'pointer'"
      :url="'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0'"
      @load="layerLoad"
      @click="layerClick"
    >
      <VaFeaturePopupLayer class="fpl-demo">
        <template #default="{ attributes }">
          {{ attributes.Park }}
        </template>
      </VaFeaturePopupLayer>
    </VaServerFeatureLayer>
  </VaSceneView>
</template>
<style>
.fpl-demo{
  transform: translate(-50%, -100%);
  background-color: var(--el-fill-color);
  white-space: nowrap;
}
</style>