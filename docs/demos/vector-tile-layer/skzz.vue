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


const url = `${demoEnv.skzz}/server/rest/services/Hosted/lzz3857ssss/VectorTileServer`
const url2 = `${demoEnv.skzz}/server/rest/services/Hosted/nbstest/VectorTileServer`

const url3 = 'https://basemaps.arcgis.com/arcgis/rest/services/World_Basemap_v2/VectorTileServer'

const { interceptorToggle } = useRequestInterceptor({
  urls: [ url ],
  after (e) {
    if (e.url === url) {
      e.data.capabilities = 'TilesOnly'
      console.log('e.data: ',e.data)
      e.data.fullExtent = fullExtent
      // e.data.initialExtent = fullExtent
      console.log('e.data: ',e.data)

      // e.data.tileInfo = {
      
      //   lods: lods,
      //   format: 'pbf',
      //   origin: origin,
      //   spatialReference: {
      //     wkid: 4326,
      //   },
      // }
      // e.data.tileInfo.cols = 256
      // e.data.tileInfo.rows = 256
      console.log('lods: ', e.data.tileInfo.lods)
      // e.data.tileInfo.lods = lods
  
      Reflect.deleteProperty(e.data, 'initialExtent')
      Reflect.deleteProperty(e.data, 'resourceInfo')
    } 

  },
})
interceptorToggle.add()




</script>
<template>
  <VaSceneView>
    <VaTdtBasemap
      :spatial-reference="{
        wkid: 3857
      }"
      :type="'img_w'"
    ></VaTdtBasemap>

    <!-- <VaBasemap> -->
    <VaVectorTileLayer
     
      :default-options="{
        url: url3,
      }"
    >
      <!-- <VaBasemapBaseLayers></VaBasemapBaseLayers> -->
    </VaVectorTileLayer>
    <!-- </VaBasemap> -->
  </VaSceneView>
</template>
