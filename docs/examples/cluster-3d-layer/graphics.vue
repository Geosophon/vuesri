<script lang="ts" setup>
import { VaSceneView, __VaSceneView } from '@vuesri-core/components/scene-view'
import { Map, PointSymbol3D, Query, query } from '@vuesri-core/arcgis'
import { shallowRef } from 'vue'
import VaGraphicsLayer from '@vuesri-core/components/graphics-layer'
import type Graphic from "@arcgis/core/Graphic";
import type { SceneViewProperties } from "@arcgis/core/views/SceneView";
import type arcgisCoreMap from "@arcgis/core/Map";

const map:arcgisCoreMap = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: SceneViewProperties = {
  map,
}

const source = shallowRef<Graphic[]>([])

const queryUrl =  'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0'
// const queryUrl = 'https://gs3d.geosceneonline.cn/server/rest/services/Hosted/Custer3DPoints/FeatureServer/0'
const queryObj = new Query()
queryObj.returnGeometry = true
queryObj.outFields = ['*']
queryObj.where = '1=1'
query.executeQueryJSON(queryUrl, queryObj).then(res => {
  res.features.forEach(item => {
    item.symbol = new PointSymbol3D({
      symbolLayers: [
        {
          type: 'icon',
          size: 16,
          material: {
            color: 'rgba(0,191,255,0.8)',
          },
        },
      ],
    })
  })
  source.value = res.features
  console.log('res.features', res.features)
})


</script>
<template>
  <VaSceneView 
    :default-options="defaultOptions"
  >
    <VaGraphicsLayer
      :graphics="source"
    ></VaGraphicsLayer>
  </VaSceneView>
</template>