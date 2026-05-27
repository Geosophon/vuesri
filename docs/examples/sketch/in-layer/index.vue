<script lang="ts" setup>
import { VaSketch } from '@vuesri-core/components/sketch'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaSkyBasemap } from '@vuesri-core/components/sky-basemap'
import { shallowRef } from 'vue'
import { VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import { Polygon, Graphic, SimpleFillSymbol } from '@vuesri-core/arcgis'
import type arcgisCoreGraphic from "@arcgis/core/Graphic";

const symbol = new SimpleFillSymbol({
  color: 'red',
})
const defaultGraphics = shallowRef<arcgisCoreGraphic[]>([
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
const graphics = shallowRef<arcgisCoreGraphic[]>(defaultGraphics.value)


</script>
<template>
<VaMapView>
  <VaSkyBasemap></VaSkyBasemap>  

  <VaGraphicsLayer :graphics="defaultGraphics" :opacity="0.5">
    <VaSketch
      :viewModelPolygonSymbol="symbol"
      :available-creature-tools="['polygon']"
      v-model="graphics"
    ></VaSketch>
  </VaGraphicsLayer>

  <template #after>
    <p>{{ graphics.map(item => item.geometry) }}</p>  
  </template>

</VaMapView>
</template>
