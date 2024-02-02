<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaVectorTileLayer } from '@vuesri-core/components/vector-tile-layer'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import type { Style } from 'mapbox-gl'
import { useRequestInterceptor } from '@vuesri-core/composables'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { VaTdtWebTileLayer } from '@vuesri-core/components/tdt-web-tile-layer'
import { fullExtent, lods, origin } from '@vuesri-core/shared/config/tile-info/4490'
import { TileInfo } from '@vuesri-core/arcgis'


const style = {
  version: 8,
  sprite: 'mapbox://sprites/mapbox/light-v10',
  glyphs: 'mapbox://fonts/mapbox/{fontstack}/{range}.pbf',
  
  sources: {
    'esri': {
      type: 'vector',
      tiles: [
        'http://192.168.110.241:8050/zgis/vector/tile/{z}/{x}/{y}',
      ],
      format: 'pbf',

      
    },
  },
  layers: [
    {
      'id': 'custom-go-vector-tile-layer',
      'source': 'esri',
      'source-layer': 'polygon',
      'type': 'line',
      'paint': {
        'line-color': '#ff0000',
        'line-width': 2,
      },
    },
  ],
} as Style

</script>
<template>
  <VaSceneView>
    <VaTdtBasemap
      :spatial-reference="{
        wkid: 3857
      }"
      :type="'vec_w'"
    ></VaTdtBasemap>

    <VaVectorTileLayer
      :style="style"
    >
    </VaVectorTileLayer>
  </VaSceneView>
</template>
