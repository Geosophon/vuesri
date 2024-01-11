<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaSkyBasemap } from '@vuesri-core/components/sky-basemap'
import { VaServerFeatureLayer, __VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'
import { VaFeaturePopupLayer } from '@vuesri-core/components/feature-popup-layer'
import { VaViewWhen } from '@vuesri-core/components/view-when'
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

</script>
<template>
<VaSceneView>
  <VaSkyBasemap :type="'vec_w'" :spatial-reference="{ wkid: 3857 }"></VaSkyBasemap>

  <VaServerFeatureLayer 
    :cursor="'pointer'"
    :url="'http://119.3.132.67:6080/arcgis/rest/services/YJKC/yjkc_yjkcfw/MapServer/1'"
    @load="layerLoad"
    @click="layerClick"
  >
    <VaViewWhen>
      <template #default="{ view }">
          <VaFeaturePopupLayer class="fpl-demo" :query="{
            outSpatialReference: view.spatialReference,
          }">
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