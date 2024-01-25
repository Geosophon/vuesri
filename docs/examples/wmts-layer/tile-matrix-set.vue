<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaGeoserverVectorTileLayer } from '@vuesri-core/components/geoserver-vector-tile-layer'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { Style } from 'mapbox-gl'
import { VaWmtsLayer, __VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { shallowReactive, shallowRef } from 'vue'
import { VkDuplex } from '@vunk/core'
const baseUrl = 'http://192.168.110.252:9000/geoserver/gwc/service/wmts'


const wmtsLayerLoad:__VaWmtsLayer.OnLoad = async (e) => {
  await e.layer.when()
  const view = e.view as __esri.MapView
  view.goTo(e.layer.activeLayer.fullExtent)
}


</script>
<template>
  <VkDuplex
    with-flex="both"
    :direction="'row'"
  >
    <template #one>
      <VaSceneView>
        <VaTdtBasemap
          :spatial-reference="{
            wkid: 3857,
          }"
          :type="'vec_w'"
        ></VaTdtBasemap>

        <VaWmtsLayer
   
          :url="baseUrl"
          :service-mode="'KVP'"
          :active-layer="{
            id: 'cite:lzz0',
            imageFormat: 'image/png',
            tileMatrixSetId: 'EPSG:3857'
          }"
          :custom-parameters="{
            layerId: 'cite:lzz0'
          }"
          @load="wmtsLayerLoad"
        >
        </VaWmtsLayer>
      </VaSceneView>
    </template>
    <template #two>
      <!-- <VaMapView>
        <VaTdtBasemap
          :spatial-reference="{
            wkid: 4326
          }"
          :type="'vec_c'"
        ></VaTdtBasemap>

        <VaWmtsLayer
          :url="baseUrl"
          :service-mode="'KVP'"
          :active-layer="{
            id: 'cite:lzz0',
            imageFormat: 'image/png',
            tileMatrixSetId: 'EPSG:4326'
          }"
          :custom-parameters="{
            layerId: 'cite:lzz0'
          }"
          @load="wmtsLayerLoad"
        >
        </VaWmtsLayer>
      </VaMapView> -->
    </template>
  </VkDuplex>
</template>
