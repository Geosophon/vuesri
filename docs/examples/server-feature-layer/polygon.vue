<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaSkyBasemap } from '@vuesri-core/components/sky-basemap'
import { VaServerFeatureLayer, __VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'
import { ref } from 'vue'
import type SceneView from "@arcgis/core/views/SceneView";

const layerLoad:__VaServerFeatureLayer.OnLoad = async (e) => {
  const view = e.view as SceneView
  
  await view.when()
  await e.layer.when()
  view.goTo([
    121.63143398052135,
    30.00697132738692,
  ], {
    animate: false,
  }).then(() => {
    view.zoom = 12
  })
  
}
const layerClick:__VaServerFeatureLayer.OnClick = async (e) => {
  const { result } = e
  if (result) {
    console.log(result)
  }
}

const definitionExpression = ref('1=1')
</script>
<template>
<VaSceneView>
  <VaSkyBasemap 
    :type="'vec_w'" 
    :spatial-reference="{ wkid: 3857 }"
  ></VaSkyBasemap>

  <VaServerFeatureLayer 
    :default-options="{
      elevationInfo: {
        mode: 'on-the-ground',
        
      },
    }"
    :definitionExpression="definitionExpression"
    :cursor="'pointer'"
    :url="'http://t1.zjsophon.com:14000/arcgis/rest/services/ZHNLW/ZHNLWLC_20231011/MapServer/0'"
    @load="layerLoad"
    @click="layerClick"
    
  >
  </VaServerFeatureLayer>

</VaSceneView>
</template>
