<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaGraphic } from '@vuesri-core/components/graphic'
import { VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'

import { Point, PointSymbol3D } from '@vuesri-core/arcgis'

const geometry = new Point({
  latitude: 30.066146833965956,
  longitude: 121.11044546717469,
})
const symbol = new PointSymbol3D({
  symbolLayers: [
    {
      type: 'icon',
      resource: {
        href: import.meta.env.VITE_BASE_URL + '/images/demo/projectPoint.png',
      },
      size: 64,
      anchor: 'bottom',
    },
    {
      type: 'text',
      material: {
        color: 'white',
      },
      halo: {
        color: 'black',
        size: 2,
      },
      size: 12,
      font: {
        family: 'sans-serif',
        weight: 'bold',
      },
      text: '测试',
      verticalAlignment: 'bottom',
      horizontalAlignment: 'center',
      anchor: 'bottom',
     
    },
  ],
})

</script>
<template>
  <VaSceneView
    :default-options="{
      zoom: 2,
      center: [121.11044546717469, 30.066146833965956]
    }"
  >
    <VaTdtBasemap 
      :type="'vec_w'"
      :anno="false" 
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>

    <VaGraphicsLayer>
      <VaGraphic 
        :geometry="geometry" 
        :symbol="symbol"
      ></VaGraphic>
    </VaGraphicsLayer>
  </VaSceneView>
</template>
