<script lang="ts" setup>
import { VaGraphicsLayer, __VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { Polygon, Graphic, SimpleFillSymbol } from '@vuesri-core/arcgis'
import HighlightGraphic from './highlight-graphic.vue'
import { FormItemRendererSource, VkfForm } from '@vunk/form'
import { ref } from 'vue'
import { setData } from '@vunk/core'
import type MapView from "@arcgis/core/views/MapView";

const graphics = [
  new Graphic({
    geometry: new Polygon({
      rings: [
        [
          [120, 30],
          [121, 30],
          [121, 31],
          [120, 30],
        ],
      ],
    }),
    symbol: new SimpleFillSymbol({
      color: 'red',
    }),
    attributes: {
      ObjectID: 1,
    },
  }),

  new Graphic({
    geometry: new Polygon({
      rings: [
        [
          [120, 31],
          [121, 32],
          [121, 32],
          [120, 30],
        ],
      ],
    }),
    symbol: new SimpleFillSymbol({
      color: 'red',
    }),
    attributes: {
      ObjectID: 2,
    },
  }),
]
const highlightSymbol = new SimpleFillSymbol({
  color: 'blue',
})
const layerload:__VaGraphicsLayer.OnLoad = async (e) => {
  const view = e.view as MapView
  await e.layer.when()
  view.goTo(e.layer.graphics)
}
const formData = ref({})
const formItems: FormItemRendererSource[] = [
  {
    templateType: 'VkfRadio',
    prop: 'ObjectID',
    label: 'ObjectID',
    options: [
      {
        label: '1',
        value: 1,
      },
      {
        label: '2',
        value: 2,
      },
    ],
  },
]
</script>
<template>
<VaMapView>
  <template #before>
    <VkfForm 
      :formItems="formItems" 
      :data="formData" 
      @setData="setData(formData, $event)"
    ></VkfForm>
  </template>
  <VaTdtBasemap></VaTdtBasemap>
  <VaGraphicsLayer :graphics="graphics" @load="layerload">
    <HighlightGraphic 
        :data="formData"
        :symbol="highlightSymbol"
    ></HighlightGraphic>
  </VaGraphicsLayer>
</VaMapView>
</template>
