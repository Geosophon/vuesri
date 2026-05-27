<script lang="ts" setup>
import { VaSceneView, __VaSceneView } from '@vuesri-core/components/scene-view'
import { Map } from '@vuesri-core/arcgis'
import { VaIntegratedMesh3dTilesLayer, __VaIntegratedMesh3dTilesLayer } from '@vuesri-core/components/integrated-mesh-3d-tiles-layer'
import { VaAreaMeasurement3d } from '@vuesri-core/components/area-measurement-3d'
import type { SceneViewProperties } from "@arcgis/core/views/SceneView";

const map = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: SceneViewProperties = {
  map,
}

const url4 = 'https://assets.ion.cesium.com/us-east-1/asset_depot/75343/NYCDoITT/v1/tileset.json'

const layerLoad: __VaIntegratedMesh3dTilesLayer.OnLoad = async ({ view, layer }) => {
  await view.when()
  await layer.when()
  view.goTo({
    target: layer.fullExtent,
  })
}

</script>
<template>
  <VaSceneView :default-options="defaultOptions">
    <VaIntegratedMesh3dTilesLayer
      :default-options="{
        customParameters: {
          v: '2'
        }
      }"
      :token="'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI4MjkwNjdjNi02OTgzLTQ4ZmMtYjQ3OS05YTIyYTgyMGU2OTMiLCJpZCI6NTQxNDAsImFzc2V0SWQiOjc1MzQzLCJhc3NldHMiOnsiNzUzNDMiOnsidHlwZSI6IjNEVElMRVMiLCJwcmVmaXgiOiJOWUNEb0lUVC92MSJ9fSwic3JjIjoiZGViYWUyOWQtMjZmYy00NTZlLThlMTMtMmQ1ZjdkNDQ1NTcyIiwiaWF0IjoxNzExMzUyMjY1LCJleHAiOjE3MTEzNTU4NjV9.nyAEmWyZe90CeVX7643KAhRXm9oST88IyJOwmXJ-p70'"
      :url="url4"
      @load="layerLoad"
    >
    </VaIntegratedMesh3dTilesLayer>

    <VaAreaMeasurement3d
      :position="'top-right'"
    ></VaAreaMeasurement3d>
  </VaSceneView>
</template>