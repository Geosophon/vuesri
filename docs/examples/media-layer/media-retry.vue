<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaMediaLayer } from '@vuesri-core/components/media-layer'
import { Extent } from '@vuesri-core/arcgis'

import {
  LocalMediaElementSource,
  ExtentAndRotationGeoreference,
  ImageElement,
} from '@vuesri-core/arcgis/4.24'
import type supportLocalMediaElementSource from "@arcgis/core/layers/support/LocalMediaElementSource";

const source: supportLocalMediaElementSource = new LocalMediaElementSource({
  elements: [
    new ImageElement({
      image: import.meta.env.VITE_BASE_URL + '/data/2.jpg',
      georeference: new ExtentAndRotationGeoreference({
        extent: new Extent({
          xmin: -150,
          ymin: 1,
          xmax: 20,
          ymax: 80,
          spatialReference: {
            wkid: 4326,
          },
        }),
      }),
    }),
  ],
})


const changeSource = () => {
  source.elements.addMany([
    new ImageElement({
      image: import.meta.env.VITE_BASE_URL + '/data/1.jpg',
      georeference: new ExtentAndRotationGeoreference({
        extent: new Extent({
          xmin: -150,
          ymin: 1,
          xmax: 20,
          ymax: 80,
          spatialReference: {
            wkid: 4326,
          },
        }),
      }),
    }),
    new ImageElement({
      image: import.meta.env.VITE_BASE_URL + '/data/3.jpg',
      georeference: new ExtentAndRotationGeoreference({
        extent: new Extent({
          xmin: -150,
          ymin: 1,
          xmax: 20,
          ymax: 80,
          spatialReference: {
            wkid: 4326,
          },
        }),
      }),
    }),
  ])
}


</script>
<template>
  <VaSceneView
    :default-options="{
      zoom: 2
    }"
  >
    <template #before>
      <p>
        <ElButton @click="changeSource">
          change source
        </ElButton>
      </p>
    </template>

    <VaTdtBasemap 
      :type="'vec_c'"
      :anno="false" 
  
      :spatial-reference="{
        wkid: 4326
      }"
    ></VaTdtBasemap>

    <VaMediaLayer
      :source="source"
      :opacity="0.5"
    ></VaMediaLayer>
  </VaSceneView>
</template>
