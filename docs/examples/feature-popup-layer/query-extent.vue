<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaSkyBasemap } from '@vuesri-core/components/sky-basemap'
import { VaServerFeatureLayer, __VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'
import { VaFeaturePopupLayer } from '@vuesri-core/components/feature-popup-layer'
import { levelToScale } from '@vuesri-core/shared/config/tile-info/3857'
import type SceneView from "@arcgis/core/views/SceneView";

const url = 'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0'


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
const maxScale = levelToScale[18]
const minScale = levelToScale[4]
</script>
<template>
  <VaSceneView>
    <VaSkyBasemap
      :type="'vec_w'"
      :spatial-reference="{ wkid: 3857 }"
    ></VaSkyBasemap>
    <VaServerFeatureLayer 
      :visible="false"
      :cursor="'pointer'"
      :url="url"
      @load="layerLoad"
      @click="layerClick"
    >
      <VaFeaturePopupLayer
        class="fpl-demo"
        :query-extent="true"
        :max-scale="maxScale"
        :min-scale="minScale"
      >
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