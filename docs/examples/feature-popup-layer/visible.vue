<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaSkyBasemap } from '@vuesri-core/components/sky-basemap'
import { VaServerFeatureLayer, __VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'
import { VaFeaturePopupLayer } from '@vuesri-core/components/feature-popup-layer'
import { ref } from 'vue'
import { levelToScale } from '@vuesri-core/shared/config/tile-info/3857'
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

const visible = ref(false)
const preVisible = ref(false)
</script>
<template>
<VaSceneView>
  <template #before>

    <p>
      <ElButton @click="preVisible = !preVisible">{{ preVisible }}</ElButton>
    </p>
  </template>
  <VaSkyBasemap :type="'vec_w'" :spatial-reference="{ wkid: 3857 }"></VaSkyBasemap>
  <VaServerFeatureLayer 
    :cursor="'pointer'"
    :url="'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0'"
    @load="layerLoad"
    @click="layerClick"
  >
    <VaFeaturePopupLayer 
      class="fpl-demo" 
      :visible="preVisible && visible" 
      @update:visible="visible = $event"
      :max-scale="levelToScale[9]"
      :min-scale="levelToScale[1]"
      :query-extent="true"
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