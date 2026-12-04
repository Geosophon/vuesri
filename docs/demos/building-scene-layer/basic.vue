<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaBuildingSceneLayer, __VaBuildingSceneLayer } from '@vuesri-core/components/building-scene-layer'
const url = 'https://tiles.arcgis.com/tiles/V6ZHFr6zdgNZuVG0/arcgis/rest/services/BSL__4326__US_Redlands__EsriAdminBldg_PublicDemo/SceneServer'

const layerLoad:__VaBuildingSceneLayer.OnLoad = async ({
  view, layer,
}) => {
  await layer.when()
  view.goTo(layer.fullExtent)
}
</script>
<template>
  <VaSceneView
    :default-options="{
      zoom: 2
    }"
  >
    <VaTdtBasemap 
      :type="'vec_w'"
      :anno="false" 
  
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>
    <VaBuildingSceneLayer
      :url="url"
      @load="layerLoad"
    ></VaBuildingSceneLayer>
  </VaSceneView>
</template>
