<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaWmsLayer } from '@vuesri-core/components/wms-layer'
import { VaWmsLayerOnClick, __VaWmsLayerOnClick } from '@vuesri-core/components/wms-layer-on-click'
import { VaSketch } from '@vuesri-core/components/sketch'
import { shallowRef } from 'vue'
import { demoEnv } from '#e/shared/demo-env'
const geometry = shallowRef<__esri.Graphic[]>([])
const completeGeometry = shallowRef('')

const sketchComplete = () => {

  const polygon = geometry.value[0].geometry as __esri.Polygon

  const ring = [...polygon.rings[0]]

  const ringStrArr = ring.map((v) => {
    return [v[0], v[1]].join(' ')
  })

  const polygonStr = `POLYGON((${ringStrArr.join(', ')}))`

  completeGeometry.value = polygonStr
}
const layerClick: __VaWmsLayerOnClick.OnClick = (e) => {
  console.log('layerClick', e)
}
</script>
<template>
<VaSceneView>
  <template #after>
    {{ completeGeometry }}
  </template>
  <VaTdtBasemap 
    :type="'vec_c'"
    :anno="false" 
    :spatial-reference="{
      wkid: 4490
    }"
  ></VaTdtBasemap>
  <VaSketch 
    :multiple="false"
    :available-creature-tools="['rectangle']"
    v-model="geometry"
    @complete="sketchComplete"
  >
  </VaSketch>
  <VaWmsLayer
    url="${demoEnv.geoServerAlt}/geoserver/developReformDatahouse/ows"

    :custom-parameters="{
      'VERSION': '1.3.0',
      'CQL_FILTER': completeGeometry ? `INTERSECTS(shape, ${completeGeometry})` : '1=1'
    }"
    :sublayers="[
      {
        name: 'developReformDatahouse:tb_poi_gs',
        visible: true,
        queryable: true,
        popupEnabled: false,
      }
    ]"
  >
      <VaWmsLayerOnClick @click="layerClick"></VaWmsLayerOnClick>
  </VaWmsLayer>

</VaSceneView>
</template>
