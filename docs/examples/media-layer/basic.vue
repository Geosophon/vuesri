<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaMediaLayer, __VaMediaLayer } from '@vuesri-core/components/media-layer'

import { Extent } from '@vuesri-core/arcgis'

import {
  LocalMediaElementSource,
  VideoElement,
  ExtentAndRotationGeoreference,
} from '@vuesri-core/arcgis/4.24'
import type supportLocalMediaElementSource from "@arcgis/core/layers/support/LocalMediaElementSource";

const source: supportLocalMediaElementSource = new LocalMediaElementSource({
  elements: [
    new VideoElement({
      video: 'https://arcgis.github.io/arcgis-samples-javascript/sample-data/media-layer/videos/hurricanes_aerosol-aug.mp4',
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

const handleClick:__VaMediaLayer.OnClick = (e) => {
  // console.log(e.result)
}
</script>
<template>
  <VaSceneView
    :default-options="{
      zoom: 2
    }"
  >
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
      @click="handleClick"
    ></VaMediaLayer>
  </VaSceneView>
</template>
