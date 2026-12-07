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
import { demoEnv } from '#e/shared/demo-env'


const url = `https://api.maptiler.com/maps/basic/style.json?key=${demoEnv.maptilerKey}`

const style = {
  'version': 8,
  'sources': {
    'lzz38570222': {
      'type': 'vector',
      'tiles': [
        `${demoEnv.geoServer}/geoserver/gwc/service/tms/1.0.0/cite%3Alzz3857@lzz385702@pbf/{z}/{x}/-{y}.pbf`,
      ],
    },
  },
  'layers': [
    {
      'id': 'lzz3857',
      'type': 'fill',
      'source': 'lzz38570222',
      'source-layer': 'lzz3857',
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
