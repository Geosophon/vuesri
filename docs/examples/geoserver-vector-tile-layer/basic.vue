<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaGeoserverVectorTileLayer } from '@vuesri-core/components/geoserver-vector-tile-layer'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { Style } from 'mapbox-gl'
import { VaWmtsLayer, __VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { shallowReactive, shallowRef } from 'vue'
const baseUrl = 'http://192.168.110.252:9000/geoserver/gwc/service/wmts'


const tileMatrixSetReflect = shallowReactive(
  {} as Record<string, __esri.TileMatrixSet>,
)

const tileMatrixSetId = 'EPSG:4326'

const wmtsLayerLoad:__VaWmtsLayer.OnLoad = async (e) => {
  console.log('e: ',e)
  await e.layer.when()
  const view = e.view as __esri.MapView
  view.goTo(e.layer.activeLayer.fullExtent)


  e.layer.activeLayer.tileMatrixSets.forEach(item => {
    tileMatrixSetReflect[item.id] = item
  })
  console.log('tileMatrixSetReflect: ',tileMatrixSetReflect)
}


const vectorUrl = 'http://192.168.110.252:9000/geoserver/gwc/service/wmts'

</script>
<template>
  <VaMapView>
    <VaTdtBasemap
      :spatial-reference="{
        wkid: 4326
      }"
      :type="'vec_c'"
    ></VaTdtBasemap>

    <!-- <VaGeoserverVectorTileLayer
      v-if="tileMatrixSetReflect[tileMatrixSet]?.tileInfo"
      :url="vectorUrl"
      :layer-id="'cite:V20240121-000001-P3'"
      :tile-matrix-set="tileMatrixSet"
      :tile-info="tileMatrixSetReflect[tileMatrixSet].tileInfo"
    ></VaGeoserverVectorTileLayer> -->

    <VaWmtsLayer
      :url="baseUrl"
      :service-mode="'KVP'"
      :active-layer="{
        id: 'cite:V20240121-000001-P3',
        imageFormat: 'image/png',
        tileMatrixSetId: tileMatrixSetId
      }"
      :custom-parameters="{
        format: 'image/png',
        layerId: 'cite:V20240121-000001-P3'
      }"
      :opacity="1"
      
      @load="wmtsLayerLoad"
    >
    </VaWmtsLayer>
  </VaMapView>
</template>
