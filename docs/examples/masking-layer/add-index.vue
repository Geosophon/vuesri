<script lang="ts" setup>
import { VaMaskingLayer } from '@vuesri-core/components/masking-layer'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaSkyBasemap } from '@vuesri-core/components/sky-basemap'

import { Polygon, SimpleRenderer } from '@vuesri-core/arcgis'
import { shallowRef } from 'vue'
import { VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import { VaGraphic } from '@vuesri-core/components/graphic'
import { VaGeojsonLayer, __VaGeojsonLayer } from '@vuesri-core/components/geojson-layer'
import type MapView from "@arcgis/core/views/MapView";
import type geometryPolygon from "@arcgis/core/geometry/Polygon";

const geojsonUrl = import.meta.env.VITE_BASE_URL + '/data/cell.json'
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
      [125, 50],
      [125, 18],
    ],
  ],
})
const geometry = shallowRef<geometryPolygon>(geometry2) 

const show = shallowRef(false)
const maskingIndex = shallowRef(99)

const change = () => {
  geometry.value = geometry1
}

const renderer = new SimpleRenderer({
  symbol: {
    type: 'simple-fill',
    color: [200, 0, 0, 0.9],
    outline: {
      color: [0, 0, 0, 1],
      width: 1,
    },
  },
})
const layerLoad: __VaGeojsonLayer.OnLoad = async (e) => {
  const view = e.view as MapView
  await e.layer.when()
  view.goTo(e.layer.fullExtent)
}

</script>
<template>
  <VaMapView>
    <template #before>
      <p>
        <el-button @click="show = !show">
          show {{ show }}
        </el-button>
        <el-button @click="change">
          change
        </el-button>

        <el-button @click="maskingIndex++">
          maskingIndex {{ maskingIndex }}++
        </el-button>
        <el-button @click="maskingIndex--">
          maskingIndex{{ maskingIndex }}--
        </el-button>
      </p>
    </template>

    <VaSkyBasemap
      :spatial-reference="{wkid: 4326}"
      :type="'vec_c'"
    ></VaSkyBasemap>


    <VaMaskingLayer
      v-if="show"
      :color="[0, 0, 0, 0.7]"
      :distance="24"
      :geometry="geometry"
      :index="maskingIndex"
    ></VaMaskingLayer>


  
    <VaGraphicsLayer :index="98">
      <VaGraphic :geometry="geometry2">
      </VaGraphic>
    </VaGraphicsLayer>


    <VaGeojsonLayer
      :url="geojsonUrl"
      :geometry-type="'polygon'"
      :index="100"
      :renderer="renderer"
      @load="layerLoad"
    >
    </VaGeojsonLayer>
  </VaMapView>
</template>
