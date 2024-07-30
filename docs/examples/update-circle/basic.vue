<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { Circle, Graphic, Map, Point } from '@vuesri-core/arcgis'
import { __VaGraphicsLayer, VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import { shallowRef } from 'vue'
import updateVue from './update.vue'


const map:__esri.Map = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: __esri.SceneViewProperties = {
  map,
  center: new Point({
    latitude: 30,
    longitude: 120,
  }),
  zoom: 11,
}

const graphics = [
  new Graphic({
    geometry: new Circle({
      center: new Point({
        latitude: 30,
        longitude: 120,
      }),
      radius: 3000,
      radiusUnit: 'meters',
    }),
    
    attributes: {
      title: 'cx1',
    },

  }),
]

const layer1 = shallowRef<__esri.GraphicsLayer>()
const currrentGraphic = shallowRef<__esri.Graphic>()
const layer1Load:__VaGraphicsLayer.OnLoad = ({ layer }) => {
  layer1.value = layer
}

const layerClick:__VaGraphicsLayer.OnClick = ({
  result,
}) => {
  currrentGraphic.value = result?.graphic
}



</script>
<template>
  <VaSceneView 
    :default-options="defaultOptions"
  >
    <template #before>
      {{ currrentGraphic?.attributes['title'] }}
      <el-divider></el-divider>
      
      <p>
        <updateVue
          :graphic="currrentGraphic"
        ></updateVue>
      </p>
    </template>
    
    <VaGraphicsLayer
      :graphics="graphics"
      :title="'Layer 1'"
      :default-options="{
        elevationInfo: {
          mode: 'on-the-ground',
        },
      }"
      @load="layer1Load"
      @click="layerClick"
    ></VaGraphicsLayer>
  </VaSceneView>
</template>