<script lang='ts' setup>
import { VaMediaLayer } from '@vuesri-core/components/media-layer'
import { Extent } from '@vuesri-core/arcgis'
import { LocalMediaElementSource, ImageElement, ExtentAndRotationGeoreference } from '@vuesri-core/arcgis/4.24'
import cloudImg from './img.png'
import type supportLocalMediaElementSource from "@arcgis/core/layers/support/LocalMediaElementSource";

const source: supportLocalMediaElementSource = new LocalMediaElementSource({
  elements: [
    new ImageElement({
      image: cloudImg,
      georeference: new ExtentAndRotationGeoreference({
        extent: new Extent({
          xmin: 120.19741890224812,
          ymin: 29.145493440582083,
          xmax: 122.83118597998016,
          ymax: 30.407506831995352,
          spatialReference: {
            wkid: 4326,
          },
        }),
      }),
    }),
  ],
})
console.log(source, 'source')
</script>
<template>
  <VaMediaLayer :source="source"></VaMediaLayer>
</template>
<style lang='scss' scoped>
</style>