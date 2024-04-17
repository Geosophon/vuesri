<script lang="ts" setup>
import { VaSceneView, __VaSceneView } from '@vuesri-core/components/scene-view'
import { Extent } from '@vuesri-core/arcgis'
import { VaMediaTileLayer } from '@vuesri-core/components/media-tile-layer'
import { VaTdtBasemap } from '@vuesri/core'


// 120.86486802,30.93426796,121.0061519,30.77097798
const extent = new Extent({
  xmin: 120.86486802,
  ymin: 30.77097798,
  xmax: 121.0061519,
  ymax: 30.93426796,
  spatialReference: {
    wkid: 4326,
  },
})

// const url = '/test-api/layer/media/elements'
const url = 'http://119.3.38.30:8087/layer/media/elements'

const defaultOptions: __esri.SceneViewProperties = {
  center: extent.center,
  scale: 4500,
}

</script>
<template>
  <VaSceneView 
    :default-options="defaultOptions"
  >
    <VaTdtBasemap
      type="vec_w"
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>
    <VaMediaTileLayer
      :url="url"
      :layer-name="'rs1'"
    ></VaMediaTileLayer>
  </VaSceneView>
</template>