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

const url = 'https://skzz.cn/server/rest/services/Hosted/lzz4326/VectorTileServer'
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
  <VaSceneView
    :default-options="{
      viewingMode: 'local',
      spatialReference: {
        wkid: 4326
      }
    }"
  >
    <VaTdtBasemap
      :spatial-reference="{
        wkid: 4326
      }"
      :type="'img_c'"
    ></VaTdtBasemap>

    <!-- <VaBasemap>
      <VaVectorTileLayer
        :orphan="true"
        :default-options="{
          url: url,
        }"
      >
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaVectorTileLayer>
    </VaBasemap> -->
    <VaVectorTileLayer

      :default-options="{
        url: url,
      }"
    >
    </VaVectorTileLayer>
  </VaSceneView>
</template>
