<script lang="ts" setup>
import { VaSceneView, __VaSceneView } from '@vuesri-core/components/scene-view'
import { Map, PointSymbol3D, Query, query } from '@vuesri-core/arcgis'
import { VaCluster3dLayer, __VaCluster3dLayer } from '@vuesri-core/components/cluster-3d-layer'
import { shallowRef } from 'vue'
import { UniqueValueRenderer } from 'esri/renderers'
import { uniqueValueInfos } from './const'


const map:__esri.Map = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: __esri.SceneViewProperties = {
  map,
}

const source = shallowRef<__esri.Graphic[]>([])
const fields = shallowRef<__esri.Field[]>([])
const renderer = new UniqueValueRenderer({
  field: 'cid',
  defaultSymbol: new PointSymbol3D({
    symbolLayers: [
      {
        type: 'icon',
        size: 16,
        material: {
          color: 'rgba(0,191,255,0.8)',
        },
      },
    ],
  }),
  uniqueValueInfos,
 
})

const queryUrl = 'https://gs3d.geosceneonline.cn/server/rest/services/Hosted/Custer3DPoints/FeatureServer/0'
const queryObj = new Query()
queryObj.returnGeometry = true
queryObj.outFields = ['*']
queryObj.where = '1=1'
query.executeQueryJSON(queryUrl, queryObj).then(res => {
  source.value = res.features
  fields.value = res.fields
})

const layerLoad:__VaCluster3dLayer.OnLoad = async (e) => {
  const view = e.view as __esri.SceneView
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
      :fields="fields"
      :geometry-type="'point'"
      :object-id-field="'fid'"
      :renderer="renderer"
      @load="layerLoad"
    ></VaCluster3dLayer>
  </VaSceneView>
</template>