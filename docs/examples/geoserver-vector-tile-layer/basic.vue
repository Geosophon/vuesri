<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaGeoserverVectorTileLayer } from '@vuesri-core/components/geoserver-vector-tile-layer'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { Style } from 'mapbox-gl'
import { VaWmtsLayer, __VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { shallowReactive, shallowRef } from 'vue'
const baseUrl = 'http://192.168.110.252:9000/geoserver/gwc/service/wmts'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { VaTdtWebTileLayer } from '@vuesri-core/components/tdt-web-tile-layer'



const tileMatrixSetReflect = shallowReactive(
  {} as Record<string, __esri.TileMatrixSet>,
)
const fullExtent = shallowRef<__esri.Extent>()

const tileMatrixSetId = 'EPSG:4326'


const wmtsLayerLoad:__VaWmtsLayer.OnLoad = async (e) => {
  const view = e.view as __esri.MapView
  await view.when()
  await e.layer.when()
  view.goTo(e.layer.activeLayer.fullExtent)
  fullExtent.value = e.layer.activeLayer.fullExtent
  console.log('fullExtent', fullExtent.value)
  e.layer.activeLayer.tileMatrixSets.forEach(item => {
    tileMatrixSetReflect[item.id] = item
  })
  console.log('tileMatrixSetReflect: ',tileMatrixSetReflect)
}

const vectorUrl = 'http://192.168.110.252:9000/geoserver/gwc/service/wmts'

</script>
<template>
  <VaMapView>
    <!-- <VaTdtBasemap
      :spatial-reference="{
        wkid: 4326
      }"
      :type="'vec_c'"
    ></VaTdtBasemap> -->

    <VaBasemap>
      <VaTdtWebTileLayer>
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaTdtWebTileLayer>
      
      <!-- 设置图层待挂载 -->
      <VaWmtsLayer
        :orphan="true"
        :url="baseUrl"
        :service-mode="'KVP'"
        :active-layer="{
          id: 'cite:cx4326',
          imageFormat: 'image/png',
          tileMatrixSetId: tileMatrixSetId
        }"
        :custom-parameters="{
          format: 'image/png',
          layerId: 'cite:cx4326'
        }"
        @load="wmtsLayerLoad"
      >
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaWmtsLayer>
    </VaBasemap>

    <VaGeoserverVectorTileLayer
      v-if="tileMatrixSetReflect[tileMatrixSetId]?.tileInfo && fullExtent"
      :url="vectorUrl"
      :layer-id="'cite:cx4326'"
      :full-extent="fullExtent"
      :tile-matrix-set-id="tileMatrixSetId"
      :tile-info="tileMatrixSetReflect[tileMatrixSetId].tileInfo"
    ></VaGeoserverVectorTileLayer>

    <!-- <VaWmtsLayer
      :url="baseUrl"
      :service-mode="'KVP'"
      :active-layer="{
        id: 'cite:cx4326',
        imageFormat: 'image/png',
        tileMatrixSetId: tileMatrixSetId
      }"
      :custom-parameters="{
        format: 'image/png',
        layerId: 'cite:cx4326'
      }"
      :opacity="1"
      @load="wmtsLayerLoad"
    >
    </VaWmtsLayer> -->
  </VaMapView>
</template>
