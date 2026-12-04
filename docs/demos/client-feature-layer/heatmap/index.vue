<script lang="ts" setup>
import { VaClientFeatureLayer, __VaClientFeatureLayer } from '@vuesri-core/components/client-feature-layer'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { Ref, shallowRef } from 'vue'

import { getTestData } from './request'
import { VaViewWhen } from '@vuesri-core/components/view-when'

import { Graphic, Point, heatmapRendererCreator } from '@vuesri-core/arcgis'

const renderer = shallowRef() as Ref<__esri.Renderer>
/* init source */
const source = shallowRef<__esri.Graphic[]>([])
const setSource = () => {
  getTestData().then(res => {
    source.value = res.centerPoints.map((item, index) => {
      return new Graphic({
        geometry: new Point({
          longitude: item.centerPoint[0],
          latitude: item.centerPoint[1],
        }),
        attributes: {
          probabilityDensity: item.probabilityDensity,
          ranking: item.ranking,
          ObjectID: index,
        },
      
      })
    })

  })
}
setSource()

/* init source end */
const layerClick:__VaClientFeatureLayer.OnClick = (e) => {
  const { result } = e
  if (result) {
    console.log(result)
  }
}
const layerChange: __VaClientFeatureLayer.OnChange = async (e) => {
  const layer = e.layer
  const view = e.view as __esri.SceneView
  await layer.when()
  view.goTo(source.value)

  const res = await heatmapRendererCreator.createRenderer({
    layer: layer,
    view: view,
    field: 'probabilityDensity',
    
  }) 
  console.log(res)
  renderer.value = res.renderer
  
}

const changeData = () => {
  setSource()
}
const clear = () => {
  source.value = []
}
</script>
<template>
<VaSceneView>
  <template #before>
    <p>

      <ElButton @click="changeData()">getTestData</ElButton>
      <ElButton @click="clear">清空</ElButton>
    </p>

  </template>
  <VaTdtBasemap :type="'img_w'" :spatialReference="{ wkid: 3857 }"></VaTdtBasemap>
  <VaViewWhen>
    <template #default="{ spatialReference }">
      <VaClientFeatureLayer 
        :spatialReference="spatialReference"
        :renderer="renderer"
        :source="source" 
        :fields="[
          { name: 'ObjectID', type: 'oid' },
          { name: 'probabilityDensity', type: 'double' },
          { name: 'ranking', type: 'double' }
        ]" 
        :geometry-type="'point'" 
        :object-id-field="'ObjectID'"
        :cursor="'pointer'"
        @click="layerClick"
        @change="layerChange"
      ></VaClientFeatureLayer>
    </template>
  </VaViewWhen>

</VaSceneView>
</template>
