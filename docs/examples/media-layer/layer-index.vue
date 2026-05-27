<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaMediaLayer } from '@vuesri-core/components/media-layer'
import { VaTdtWebTileLayer } from '@vuesri-core/components/tdt-web-tile-layer'
import {
  LocalMediaElementSource,
  VideoElement,
  ExtentAndRotationGeoreference,
} from '@vuesri-core/arcgis/4.24'
import { Extent } from '@vuesri-core/arcgis'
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
</script>
<template>
  <VaSceneView>
    <VaMediaLayer
      :source="source"
    >
    </VaMediaLayer>
    
    <VaTdtWebTileLayer
      :type="'img_w'"
      :spatial-reference="{
        wkid: 3857
      }"
    >
    </VaTdtWebTileLayer>
  </VaSceneView>
</template>
