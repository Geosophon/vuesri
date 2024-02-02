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


const url = 'https://api.maptiler.com/maps/basic/style.json?key=pSHUA9sSkNny3iqoWG4P'

const style = {
  'version': 8,
  'name': 'lzz3857tuchenzhu',
  'metadata': {'maputnik:renderer': 'mbgljs'},
  'center': [120.679882, 24.143171],
  'zoom': 4,
  'sources': {
    'lzz3857tuchenzhu': {
      'type': 'vector',
      'scheme': 'tms',
      'tiles': [
        'http://192.168.110.252:9000/geoserver/gwc/service/tms/1.0.0/cite%3Alzz3857@lzz385702@pbf/{z}/{x}/{y}.pbf',
      ],
      'minZoom': 0,
      'maxzoom': 24,
    },
  },
  'sprite': 'https://maputnik.github.io/osm-liberty/sprites/osm-liberty',
  'glyphs': 'https://api.maptiler.com/fonts/{fontstack}/{range}.pbf?key={key}',
  'layers': [
    {
      'id': 'lzz3857',
      'type': 'fill',
      'source': 'taiwan',
      'source-layer': 'lzz3857',
      'layout': {'visibility': 'visible'},
      'paint': {'fill-color': '#AAD3DF'},
    },
  ],
}


</script>
<template>
  <VaSceneView>
    <VaTdtBasemap
      :spatial-reference="{
        wkid: 3857
      }"
      :type="'img_w'"
    ></VaTdtBasemap>

    <VaVectorTileLayer

      :style="style"
    >
    </VaVectorTileLayer>
  </VaSceneView>
</template>
