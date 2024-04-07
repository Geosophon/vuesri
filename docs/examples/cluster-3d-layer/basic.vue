<script lang="ts" setup>
import { VaSceneView, __VaSceneView } from '@vuesri-core/components/scene-view'
import { Map, PointSymbol3D, Query, query } from '@vuesri-core/arcgis'
import { VaCluster3dLayer, __VaCluster3dLayer } from '@vuesri-core/components/cluster-3d-layer'
import { shallowRef } from 'vue'
import { defaultClusterRenderer } from './const'

const map:__esri.Map = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: __esri.SceneViewProperties = {
  map,
}

const source = shallowRef<__esri.Graphic[]>([])
const fields = shallowRef<__esri.Field[]>([])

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
  fields.value = res.fields
})


const clusterOptions:__VaCluster3dLayer.Cluster3DLayerProperties = {
  clusterRenderer: defaultClusterRenderer,
  clusterRatio: 100,
  clusterToScale: 2000000,
  clusterMinCount: 2,
}

const layerLoad:__VaCluster3dLayer.OnLoad = async (e) => {
  const view = e.view as __esri.SceneView
  console.log('layer loaded', e.layer)
  await e.layer.when()
  view.goTo(e.layer.fullExtent)
}
</script>
<template>
  <VaSceneView 
    :default-options="defaultOptions"
  >
    <VaCluster3dLayer
      v-if="source.length"
      :source="source"
      :default-options="clusterOptions"
      @load="layerLoad"
    ></VaCluster3dLayer>
  </VaSceneView>
</template>