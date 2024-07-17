<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { Map } from '@vuesri-core/arcgis'
import { VaSketchViewModel } from '@vuesri-core/components/sketch-view-model'
import { __VaGraphicsLayer, VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import { shallowRef } from 'vue'
import { VaViewUi } from '@vuesri/core'



const map:__esri.Map = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: __esri.SceneViewProperties = {
  map,
}


const currentLayer = shallowRef<__esri.GraphicsLayer>()
const layer1 = shallowRef<__esri.GraphicsLayer>()
const layer2 = shallowRef<__esri.GraphicsLayer>()
const layer1Load:__VaGraphicsLayer.OnLoad = ({ layer }) => {
  layer1.value = layer
}
const layer2Load:__VaGraphicsLayer.OnLoad = ({ layer }) => {
  layer2.value = layer
}

const drawingGraphics = shallowRef<__esri.Graphic[]>([])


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