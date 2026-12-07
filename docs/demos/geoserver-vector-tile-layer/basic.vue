<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaGeoserverVectorTileLayer } from '@vuesri-core/components/geoserver-vector-tile-layer'
import { VaWmtsLayer, __VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { shallowRef } from 'vue'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { VaTdtWebTileLayer } from '@vuesri-core/components/tdt-web-tile-layer'
import { demoEnv } from '#e/shared/demo-env'

const baseUrl = `${demoEnv.geoServer}/geoserver/gwc/service/wmts`
const baseUrl2 = `${demoEnv.geoWebCache}/geowebcache/service/wmts`

// https://demo.invalid/geowebcache/demo/dev:D20240201-000012?gridSet=EPSG:4326&format=application/vnd.mapbox-vector-tile
const fullExtent = shallowRef<__esri.Extent>()

const tileMatrixSetId = 'EPSG:4326'
const layerId = 'dev:D20240201-000012'
const layerId2 = 'cite:cx4326'

const wmtsLayerLoad:__VaWmtsLayer.OnLoad = async (e) => {
  const view = e.view as __esri.MapView
  await view.when()
  await e.layer.when()
  view.goTo(e.layer.activeLayer.fullExtent)


  setTimeout(() => {
    console.log('e.layer.activeLayer: ', e.layer.activeLayer.tileMatrixSet)
    
    console.log('view.map.basemap.baseLayers.item[0]',view.map.basemap.baseLayers.getItemAt(0))
  }, 1000)



  fullExtent.value = e.layer.activeLayer.fullExtent
}

const vectorUrl = `${demoEnv.geoServer}/geoserver/gwc/service/wmts`



</script>
<template>
  <VaMapView>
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
          id: layerId2,
          imageFormat: 'image/png',
          tileMatrixSetId: tileMatrixSetId
        }"
        :custom-parameters="{
          format: 'image/png',
          layerId: layerId2
        }"
        @load="wmtsLayerLoad"
      >
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaWmtsLayer>
    </VaBasemap>

    <VaTdtWebTileLayer :type="'cia_c'">
    </VaTdtWebTileLayer>

    <!-- <VaGeoserverVectorTileLayer
      :url="baseUrl"
      :layer-id="layerId2"
      :tile-matrix-set-id="tileMatrixSetId"
      
      :options-from-capabilities="true"
      :default-layer-options="{
        paint: {
          'fill-color': 'red'
        }
      }"
    ></VaGeoserverVectorTileLayer> -->
  </VaMapView>
</template>
