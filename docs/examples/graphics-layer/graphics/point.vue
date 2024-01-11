<script lang="ts" setup>
import { VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import { Point, Graphic, PointSymbol3D } from '@vuesri-core/arcgis'
const graphics = [
  new Graphic({
    geometry: new Point({
      latitude: 30.066146833965956,
      longitude: 121.11044546717469,
      hasZ: true,
    }),
    symbol: new PointSymbol3D({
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

      
    }),
  }),
]
</script>
<template>
  <VaGraphicsLayer :graphics="graphics">
  </VaGraphicsLayer>
</template>
