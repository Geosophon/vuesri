<script lang="ts" setup>
import { VaTdtWebTileLayer } from '@vuesri-core/components/tdt-web-tile-layer'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'

import { 
  tileInfo as tileInfo4490v2, 
  fullExtent,
} from '@vuesri-core/shared/config/tile-info/4490v2'
import { 
  tileInfo as tileInfo4490, 
} from '@vuesri-core/shared/config/tile-info/4490'

import { createMaptilerStyle } from './maptiler'
import { TileInfo } from '@vuesri-core/arcgis'
import { VaVectorTileLayer } from '@vuesri-core/components/vector-tile-layer'
import { VaGeojsonLayer } from '@vuesri-core/components/geojson-layer'
import type { SceneViewProperties } from "@arcgis/core/views/SceneView";

const defaultOptions:SceneViewProperties = {
  viewingMode: 'local',
  spatialReference: {
    wkid: 4326,
  },
}

/* Reference in memory geojson data by a blob url */
const geojson = {
  type: 'FeatureCollection',
  features: [
    {
      'type': 'Feature',
      
      'geometry': {
        'type': 'Point',
        'coordinates': [125.6, 10.1],
      },
      'properties': {
        'name': 'Dinagat Islands',
      },
    },
  ],
}
const blob = new Blob([JSON.stringify(geojson)], {
  type: 'application/json',
})
const url = URL.createObjectURL(blob)
/* end of Reference in memory geojson data by a blob url */



const createVectorTileJson = () => {
  return {
    'currentVersion': 10.81,
    'capabilities': 'TilesOnly',
    'tiles': [
      'https://api.maptiler.com/tiles/v3-4326/{z}/{x}/{y}.pbf?key=pSHUA9sSkNny3iqoWG4P',
    ],
    fullExtent: {
      ...fullExtent,
      'spatialReference': {
        'wkid': 4326,
      },
    },
    'tileInfo': new TileInfo({
      origin: tileInfo4490v2.origin,
      lods: tileInfo4490v2.lods,
      spatialReference: {
        wkid: 4326,
      },
    }),
  }
}

const blobUrl = URL.createObjectURL(new Blob([JSON.stringify(createVectorTileJson())], { type: 'application/json' }))

const style = createMaptilerStyle(blobUrl)

</script>
<template>
<VaMapView>
  <VaBasemap>


    <VaVectorTileLayer
      :style="style"
      :orphan="true"
    >
      <VaBasemapBaseLayers />
    </VaVectorTileLayer>

    <!-- <VaTdtWebTileLayer 
      :type="'img_c'" 
      :orphan="true"
      :tile-info-version="2"
    >
      <VaBasemapBaseLayers />
    </VaTdtWebTileLayer> -->
    <!-- <VaTdtWebTileLayer 
      :type="'cia_c'" 
      :orphan="true"
      :tile-info-version="2"
    >
      <VaBasemapBaseLayers />
    </VaTdtWebTileLayer> -->
  </VaBasemap>

  <VaGeojsonLayer 
    :url="url"
    :geometry-type="'point'"
  ></VaGeojsonLayer>
</VaMapView>
</template>
