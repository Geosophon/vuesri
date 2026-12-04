<script lang="ts" setup>
import { VaSceneView, __VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtWebTileLayer } from '@vuesri-core/components/tdt-web-tile-layer'
import { VaIntegratedMesh3dTilesLayer, __VaIntegratedMesh3dTilesLayer } from '@vuesri-core/components/integrated-mesh-3d-tiles-layer'
const url1 = 'https://tiles.arcgis.com/tiles/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Utrecht_3D_Tiles_Integrated_Mesh/3DTilesServer/tileset.json'



const layerLoad: __VaIntegratedMesh3dTilesLayer.OnLoad = async ({ view, layer }) => {
  await view.when()
  await layer.when()
  view.goTo({
    target: layer.fullExtent,
    zoom: 19,
  })
}

</script>
<template>
  <VaSceneView>
    <VaTdtWebTileLayer
      :type="'vec_w'"
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtWebTileLayer>
    <VaIntegratedMesh3dTilesLayer
      :url="url1"
      
      @load="layerLoad"
    >
    </VaIntegratedMesh3dTilesLayer>
  </VaSceneView>
</template>