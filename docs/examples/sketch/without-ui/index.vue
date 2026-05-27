<script lang="ts" setup>
import { VaSketch, __VaSketch } from '@vuesri-core/components/sketch'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { ref, shallowRef } from 'vue'
import { VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import { Polygon, Graphic, SimpleFillSymbol } from '@vuesri-core/arcgis'
import { VkfRadio } from '@vunk/form/components/radio'
import type arcgisCoreGraphic from "@arcgis/core/Graphic";

type SkethInit = 'create'|'update'|'complete'
const symbol = new SimpleFillSymbol({
  color: 'red',
})
const layerGraphics = shallowRef<arcgisCoreGraphic[]>([
  new Graphic({
    geometry: new Polygon({
      rings: [
        [
          [125, 18],
          [88, 18],
          [88, 50],
          [125, 18],
        ],
      ],
    }),
    symbol,
  }),
])
const graphics = shallowRef<arcgisCoreGraphic[]>(layerGraphics.value)

const skethInit = ref<SkethInit>('complete')
const reshow = ref(true)

const sketchLoad = async ({ sketch }: __VaSketch.LoadEvent, type: SkethInit) => {
  const layer = sketch.layer
  if (type === 'update') {
    sketch.update(layer.graphics.at(-1))
  }
  if (type === 'create') {
    sketch.create('polygon')
  }
}
const sketchComplete = async () => {
  layerGraphics.value = graphics.value
  if (skethInit.value === 'create') {
    skethInit.value = 'complete' 
  }
}


</script>
<template>
<VaMapView>
  <template #before>
    <VkfRadio
      v-model="skethInit"
      :options="[
        { label: 'create', value: 'create' },
        { label: 'update', value: 'update' },
        { label: 'complete', value: 'complete' },
      ]"
      @change="reshow = false; $nextTick(() => reshow = true)"
    ></VkfRadio>
  </template>
  <VaTdtBasemap></VaTdtBasemap>  

  <VaGraphicsLayer :graphics="layerGraphics">

    <VaSketch
      v-if="reshow && skethInit !== 'complete'"
      v-show="false"
      :orphan="true"
      v-model="graphics"
      :viewModelPolygonSymbol="symbol"
      @load="(e) => sketchLoad(e, skethInit)"
      @complete="sketchComplete"
    ></VaSketch>

  </VaGraphicsLayer>
</VaMapView>
</template>
