<script lang="ts" setup>
import { VaSceneView, __VaSceneView } from '@vuesri-core/components/scene-view'
import { Map, Query, query } from '@vuesri-core/arcgis'
import { VaCluster3dLayer } from '@vuesri-core/components/cluster-3d-layer'
import { shallowRef } from 'vue'

const map:__esri.Map = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: __esri.SceneViewProperties = {
  map,
}

const source = shallowRef<__esri.Graphic[]>([])

const queryUrl = 'https://gs3d.geosceneonline.cn/server/rest/services/Hosted/Custer3DPoints/FeatureServer/0'
const queryObj = new Query()
queryObj.returnGeometry = true
queryObj.outFields = ['*']
queryObj.where = '1=1'
query.executeQueryJSON(queryUrl, queryObj).then(res => {
  source.value = res.features
  
})

</script>
<template>
  <VaSceneView 
    :default-options="defaultOptions"
  >
    <VaCluster3dLayer
      :url="'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0'"
    ></VaCluster3dLayer>
  </VaSceneView>
</template>