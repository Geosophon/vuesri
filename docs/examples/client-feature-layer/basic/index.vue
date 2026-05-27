<script lang="ts" setup>
import { VaClientFeatureLayer, __VaClientFeatureLayer } from '@vuesri-core/components/client-feature-layer'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { shallowRef } from 'vue'
import { Polygon, SimpleRenderer, PolygonSymbol3D, Graphic } from '@vuesri-core/arcgis'
import { getTestData } from './request'
import { VaViewWhen } from '@vuesri-core/components/view-when'
import type SceneView from "@arcgis/core/views/SceneView";
import type arcgisCoreGraphic from "@arcgis/core/Graphic";

const renderer = new SimpleRenderer({
  symbol: new PolygonSymbol3D({
    symbolLayers: [
      {
        type: 'extrude',
        material: {
          color: 'red',
        },
        size: 100,
      },
    ],
  }),
})
/* init source */
const source = shallowRef<arcgisCoreGraphic[]>([])
const setSource = (id = '') => {
  getTestData(id).then(res => {
    source.value = res.features.map(item => {
      return new Graphic({
        geometry: new Polygon({
          rings: item.geometry.coordinates,
        }),
        attributes: item.properties,
      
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
  const view = e.view as SceneView
  await layer.when()
  view.goTo(source.value)
}

const changeData = (id = '') => {
  setSource(id)
}
const clear = () => {
  source.value = []
}
</script>
<template>
<VaSceneView>
  <template #before>
    <p>

      <ElButton @click="changeData('2')">getTestData2</ElButton>
      <ElButton @click="changeData('3')">getTestData3</ElButton>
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
          { name: 'FID', type: 'oid' },
          { name: 'name', type: 'string' }
        ]" 
        :geometry-type="'polygon'" 
        :object-id-field="'FID'"
        :cursor="'pointer'"
        @click="layerClick"
        @change="layerChange"
      ></VaClientFeatureLayer>
    </template>
  </VaViewWhen>

</VaSceneView>
</template>
