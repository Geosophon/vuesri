<script lang='ts' setup>
import { VaMediaLayer } from '@vuesri-core/components/media-layer'
import { Extent } from '@vuesri-core/arcgis'
import { LocalMediaElementSource, ImageElement, ExtentAndRotationGeoreference } from '@vuesri-core/arcgis/4.24'

const url = 'https://ows.terrestris.de/osm/service?width=1072&height=1072&bbox=-20037508.342787%2C-20037508.342781033%2C20037508.342781033%2C20037508.342787&srs=EPSG%3A900913&format=image%2Fpng&request=GetMap&service=WMS&styles=&transparent=TRUE&version=1.1.1&layers=OSM-WMS&_ts=1712122845938'
const createElement = () => new ImageElement({
  image: url,
  // bbox=-20037508.342787%2C-20037508.342781033%2C20037508.342781033%2C20037508.342787
  georeference: new ExtentAndRotationGeoreference({
    
    extent: new Extent({
      xmin: -20037508.342787,
      ymin: -20037508.342781033,
      xmax: 20037508.342781033,
      ymax: 20037508.342787,
      spatialReference: {
        wkid: 3857,
        
      },
    }),
  }),
  
})

const elements = Array.from({ length: 1 }, () => createElement())

const source: __esri.LocalMediaElementSource = new LocalMediaElementSource({
  elements,
})
</script>
<template>
  <VaMediaLayer :source="source"></VaMediaLayer>
</template>
<style lang='scss' scoped>
</style>