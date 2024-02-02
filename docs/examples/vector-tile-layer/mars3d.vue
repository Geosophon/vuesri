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
      :default-options="{
        url: url,
        customParameters: {
          key: 'pSHUA9sSkNny3iqoWG4P'
        }
      }"
    >
    </VaVectorTileLayer>
  </VaSceneView>
</template>
