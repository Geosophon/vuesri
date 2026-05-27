<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaServerFeatureLayer, __VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'
import { VaFeaturePopupLayer } from '@vuesri-core/components/feature-popup-layer'
import { VaViewWhen } from '@vuesri-core/components/view-when'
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

</script>
<template>
  <VaSceneView>
    <VaTdtBasemap
      :type="'vec_c'"
      :spatial-reference="{ wkid: 4490 }"
    ></VaTdtBasemap>

    <VaServerFeatureLayer 
      :cursor="'pointer'"
      :url="url"
      @load="layerLoad"
      @click="layerClick"
    >
      <VaViewWhen>
        <template #default="{ view }">
          <VaFeaturePopupLayer
            class="fpl-demo"
            :query="{
              outSpatialReference: view.spatialReference,
            }"
          >
            aaaabbb
          </VaFeaturePopupLayer>
        </template>
      </VaViewWhen>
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