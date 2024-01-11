<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaSkyBasemap } from '@vuesri-core/components/sky-basemap'
import { VaServerFeatureLayer, __VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'
import { VaFeaturePopupLayer } from '@vuesri-core/components/feature-popup-layer'
import { levelToScale } from '@vuesri-core/shared/config/tile-info/3857'

const layerLoad:__VaServerFeatureLayer.OnLoad = async (e) => {
  const view = e.view as __esri.SceneView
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
const minScale = levelToScale[15]
</script>
<template>
<VaSceneView>
  <VaSkyBasemap :type="'vec_w'" :spatial-reference="{ wkid: 3857 }"></VaSkyBasemap>
  <VaServerFeatureLayer 
    :visible="false"
    :cursor="'pointer'"
    :url="'http://192.168.110.119:6080/arcgis/rest/services/xzqh/nbs_xzqh4490/MapServer/3/query'"
    @load="layerLoad"
    @click="layerClick"

  >
    <VaFeaturePopupLayer class="fpl-demo" :queryExtent="true"
    :maxScale="maxScale"
    :minScale="minScale"
    >
      <template #default="{ attributes }">
        {{ attributes.qx_name }}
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