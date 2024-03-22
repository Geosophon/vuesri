<script lang="ts" setup>
import { VaSceneView, __VaSceneView } from '@vuesri-core/components/scene-view'
import { Map } from '@vuesri-core/arcgis'
import { VaIntegratedMesh3dTilesLayer, __VaIntegratedMesh3dTilesLayer } from '@vuesri-core/components/integrated-mesh-3d-tiles-layer'
import { VaAreaMeasurement3d } from '@vuesri-core/components/area-measurement-3d'
const map = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: __esri.SceneViewProperties = {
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
      :token="'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI1YzA3ZWEzZS0yYmMzLTQ3MzAtYmQ3MS05OWNiZTBiNzQxMGQiLCJpZCI6MjU5LCJhc3NldElkIjo3NTM0MywiYXNzZXRzIjp7Ijc1MzQzIjp7InR5cGUiOiIzRFRJTEVTIiwicHJlZml4IjoiTllDRG9JVFQvdjEifX0sInNyYyI6Ijc4NmQwNDM5LTdkYmMtNDNlZS1iOWZjLThmYzljZTA3M2EyZiIsImlhdCI6MTcxMTA5MjkzNCwiZXhwIjoxNzExMDk2NTM0fQ.TPrhwltQi-DtSL1RpD3BbNuwjzmC35XIjHh2Ks5Eb2U'"
      :url="url4"
      @load="layerLoad"
    >
    </VaIntegratedMesh3dTilesLayer>

    <VaAreaMeasurement3d
      :position="'top-right'"
    ></VaAreaMeasurement3d>
  </VaSceneView>
</template>