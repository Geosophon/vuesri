<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaWmtsLayer, __VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { VkDuplex } from '@vunk/core'
import type MapView from "@arcgis/core/views/MapView";

const baseUrl = 'http://192.168.110.252:9000/geoserver/gwc/service/wmts'


const wmtsLayerLoad:__VaWmtsLayer.OnLoad = async (e) => {
  await e.layer.when()
  const view = e.view as MapView
  view.goTo(e.layer.activeLayer.fullExtent)
}


</script>
<template>
  <VkDuplex
    with-flex="both"
    :direction="'row'"
  >
    <template #one>
      <!-- <VaSceneView
        :default-options="{
          viewingMode: 'global'
        }"
      >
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
            id: 'cite:V20240129-000001-P2',
            imageFormat: 'image/png',
            tileMatrixSetId: 'EPSG:900913',
          }"
          :custom-parameters="{
            layerId: 'cite:V20240129-000001-P2',
            format: 'image/png'
          }"
          :overwrite-capabilities="{
            replaceTileMatrixSets: [
              { find: 'EPSG:900913', replacement: 'PM' },
            ],
          }"
          @load="wmtsLayerLoad"
        >
        </VaWmtsLayer>
      </VaSceneView> -->
    </template>
    <template #two>
      <VaMapView>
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
            id: 'cite:V20240207-000005-P0',
            imageFormat: 'image/png',
            tileMatrixSetId: 'EPSG:4326'
          }"
          :custom-parameters="{
            layerId: 'cite:V20240207-000005-P0'
          }"
          @load="wmtsLayerLoad"
        >
        </VaWmtsLayer>
      </VaMapView>
    </template>
  </VkDuplex>
</template>
