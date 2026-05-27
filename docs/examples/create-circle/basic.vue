<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { Map } from '@vuesri-core/arcgis'
import { __VaGraphicsLayer, VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import { shallowRef } from 'vue'
import createVue from './create.vue'
import type Graphic from "@arcgis/core/Graphic";
import type GraphicsLayer from "@arcgis/core/layers/GraphicsLayer";
import type { SceneViewProperties } from "@arcgis/core/views/SceneView";
import type arcgisCoreMap from "@arcgis/core/Map";

const map:arcgisCoreMap = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: SceneViewProperties = {
  map,
}


const currentLayer = shallowRef<GraphicsLayer>()
const layer1 = shallowRef<GraphicsLayer>()
const layer2 = shallowRef<GraphicsLayer>()
const layer1Load:__VaGraphicsLayer.OnLoad = ({ layer }) => {
  layer1.value = layer
}
const layer2Load:__VaGraphicsLayer.OnLoad = ({ layer }) => {
  layer2.value = layer
}

const drawingGraphics = shallowRef<Graphic[]>([])




</script>
<template>
  <VaSceneView 
    :default-options="defaultOptions"
  >
    <template #before>
      <p>
        <el-button @click="currentLayer = layer1">
          Layer 1
        </el-button>
        <el-button @click="currentLayer = layer2">
          Layer 2
        </el-button>

        <el-divider direction="vertical"></el-divider>
        currentLayer: {{ currentLayer?.title }}

        <el-divider></el-divider>

        <createVue
          :layer="currentLayer"
        ></createVue>
      </p>
    </template>
    
    <VaGraphicsLayer
      :title="'Layer 1'"
      :default-options="{
        elevationInfo: {
          mode: 'on-the-ground',
        },
      }"
      @load="layer1Load"
    ></VaGraphicsLayer>
    <VaGraphicsLayer
      :title="'Layer 2'"
      @load="layer2Load"
    ></VaGraphicsLayer>



    


    <template #after>
      {{ drawingGraphics }}
    </template>
  </VaSceneView>
</template>