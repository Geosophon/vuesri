<script lang="ts" setup>
import { VaMaskingLayer } from '@vuesri-core/components/masking-layer'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaSkyBasemap } from '@vuesri-core/components/sky-basemap'

import { Polygon } from '@vuesri-core/arcgis'
import { shallowRef } from 'vue'
import { VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import { VaGraphic } from '@vuesri-core/components/graphic'
import type geometryPolygon from "@arcgis/core/geometry/Polygon";

const geometry2 = new Polygon({
  rings: [
    [
      [125, 18],
      [20, 18],
      [20, 50],
      [125, 18],
    ],
  ],
})
const geometry1 = new Polygon({
  rings: [
    [
      [125, 18],
      [88, 18],
      [88, 50],
      [125, 18],
    ],
  ],
})
const geometry = shallowRef<geometryPolygon>() 
setTimeout(() => {
  geometry.value = geometry1
}, 3000)
const change = () => {
  geometry.value = geometry2
}
</script>
<template>
  <VaMapView>
    <template #before>
      <p>
        <el-button @click="change">
          change
        </el-button>
      </p>
    </template>

    <VaSkyBasemap
      :spatial-reference="{wkid: 4326}"
      :type="'vec_c'"
    ></VaSkyBasemap>


    <VaMaskingLayer
      :color="[0, 0, 0, 0.7]"
      :distance="24"
      :geometry="geometry"
      :index="99"
    ></VaMaskingLayer>


  
    <VaGraphicsLayer :index="98">
      <VaGraphic :geometry="geometry2">
      </VaGraphic>
    </VaGraphicsLayer>
  </VaMapView>
</template>
