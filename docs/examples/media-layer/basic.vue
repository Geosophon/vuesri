<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaMediaLayer } from '@vuesri-core/components/media-layer'

import { Extent } from '@vuesri-core/arcgis'

import {
  LocalMediaElementSource,
  VideoElement,
  ExtentAndRotationGeoreference,
} from '@vuesri-core/arcgis/4.24'

console.log(ExtentAndRotationGeoreference)

const source: __esri.LocalMediaElementSource = new LocalMediaElementSource({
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
</script>
<template>
<VaSceneView :defaultOptions="{
  zoom: 2
}">
  <VaTdtBasemap 
    :type="'vec_c'"
    :anno="false" 
  
    :spatial-reference="{
      wkid: 4326
    }"
  ></VaTdtBasemap>

  <VaMediaLayer :source="source"
    :opacity="0.5"
    ></VaMediaLayer>
</VaSceneView>
</template>
