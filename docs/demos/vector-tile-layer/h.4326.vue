<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaVectorTileLayer } from '@vuesri-core/components/vector-tile-layer'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { TileInfo } from '@vuesri-core/arcgis'
import { VaGeojsonLayer, __VaGeojsonLayer } from '@vuesri-core/components/geojson-layer'
import { 
  tileInfo as tileInfo4490v2, 
  fullExtent,
} from '@vuesri-core/shared/config/tile-info/4490v2'

import { createMaptilerStyle } from './maptiler'
import { demoEnv } from '#e/shared/demo-env'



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


// const url = `https://api.maptiler.com/maps/basic-4326/style.json?key=${demoEnv.maptilerKey}`
const defaultOptions:__esri.SceneViewProperties = {
  viewingMode: 'local',
  spatialReference: {
    wkid: 4326,
  },
}
const createVectorTileJson = () => {
  return {
    'currentVersion': 10.81,
    'capabilities': 'TilesOnly',
    'tiles': [
      `https://api.maptiler.com/tiles/v3-4326/{z}/{x}/{y}.pbf?key=${demoEnv.maptilerKey}`,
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

const blobUrl = URL.createObjectURL(
  new Blob([JSON.stringify(createVectorTileJson())],
  { type: 'application/json' })
)

const style = createMaptilerStyle(blobUrl)


/* geoserver */
// const baseUrl = 'https://demo.invalid/geoserver/gwc/service/wmts'
// const layerId = 'cite:cx4326'
// const tileMatrixSetId = 'EPSG:4326'
/* end of geoserver */

</script>
<template>
  <!-- :default-options="defaultOptions" -->
  <VaSceneView>
    <VaBasemap>
      <VaVectorTileLayer
        :style="style"
        :orphan="true"
      >
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaVectorTileLayer>
    </VaBasemap>

    <VaGeojsonLayer
      :cursor="'pointer'"
      :geometry-type="'point'"
      :url="url"
    ></VaGeojsonLayer>

    <!-- :options-from-capabilities="true" -->
    <!-- <VaGeoserverVectorTileLayer
      :tile-info="tileInfo4326v"
      :layer-id="layerId"
      :tile-matrix-set-id="tileMatrixSetId"
      :url="baseUrl"
    >
    </VaGeoserverVectorTileLayer> -->
  </VaSceneView>
</template>
