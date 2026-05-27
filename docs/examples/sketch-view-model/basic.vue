<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { Map } from '@vuesri-core/arcgis'
import { VaSketchViewModel } from '@vuesri-core/components/sketch-view-model'
import { __VaGraphicsLayer, VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import { shallowRef } from 'vue'
import { VaViewUi } from '@vuesri/core'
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
      <button @click="currentLayer = layer1">
        Layer 1
      </button>
      <button @click="currentLayer = layer2">
        Layer 2
      </button>
    </template>
    
    <VaGraphicsLayer
      @load="layer1Load"
    ></VaGraphicsLayer>
    <VaGraphicsLayer
      @load="layer2Load"
    ></VaGraphicsLayer>

    <VaSketchViewModel
      v-model="drawingGraphics"
      :layer="currentLayer"
    >
      <template #default="{ sketchViewModel }">
        <VaViewUi>
          <ElButton
            @click="() => sketchViewModel.create('circle', {
              hasZ: false,
            })"
          >
            Create Circle
          </ElButton>
        </VaViewUi>
      </template>
    </VaSketchViewModel>


    <template #after>
      {{ drawingGraphics }}
    </template>
  </VaSceneView>
</template>