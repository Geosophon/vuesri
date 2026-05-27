<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaSceneView } from  '@vuesri-core/components/scene-view'
import { VaGeoserverVectorTileLayer } from '@vuesri-core/components/geoserver-vector-tile-layer'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { Style } from 'mapbox-gl'
import { VaWmtsLayer, __VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { shallowReactive, shallowRef } from 'vue'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { VaTdtWmtsLayer } from '@vuesri-core/components/tdt-wmts-layer'
import { TileInfo } from '@vuesri-core/arcgis'
import { tileInfo as tileInfo3857, fullExtent as fullExtent3857 } from '@vuesri-core/shared/config/tile-info/3857'
import type MapView from "@arcgis/core/views/MapView";
import type supportTileInfo from "@arcgis/core/layers/support/TileInfo";
import type Extent from "@arcgis/core/geometry/Extent";
import type TileMatrixSet from "@arcgis/core/layers/support/TileMatrixSet";

const baseUrl = 'http://192.168.110.252:9000/geoserver/gwc/service/wmts'


const tileMatrixSetReflect = shallowReactive(
  {} as Record<string, TileMatrixSet>,
)


const fullExtent = shallowRef<Extent>()

const tileInfoN = shallowRef<supportTileInfo>()

const wmtsLayerLoad:__VaWmtsLayer.OnLoad = async (e) => {
  console.log('e: ',e)
  await e.layer.when()
  const view = e.view as MapView
  await view.when()

  view.goTo(e.layer.activeLayer.fullExtent)
  fullExtent.value = e.layer.activeLayer.fullExtent


  e.layer.activeLayer.tileMatrixSets.forEach(item => {
    tileMatrixSetReflect[item.id] = item
  })
  console.log('tileMatrixSetReflect: ',tileMatrixSetReflect)
}

const tileMatrixSetId = 'EPSG:4326'
const vectorUrl = 'http://192.168.110.222:33334/lzz/proxy/gwc/service/wmts'
const layerId = 'SSTD:V20240424-000002-P2'
const token = 'EA759D3768F743559E619E4453C2541CWR3QJHJE8OLTQIGZ'
</script>
<template>
  <VaSceneView> 
    <VaBasemap>
      <VaTdtWmtsLayer
        :orphan="true"
        :type="'img_w'"
      >
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaTdtWmtsLayer>


      <!-- Wmts => cap => layerId\tileMatrixSetId =>  lods  17 √-->
      <VaWmtsLayer
        :orphan="true"
        :url="vectorUrl"
        :service-mode="'KVP'"
        :active-layer="{
          id: layerId,
          imageFormat: 'image/png',
          tileMatrixSetId: tileMatrixSetId
        }"
        :custom-parameters="{
          format: 'image/png',
          layerId: layerId
        }"
        :opacity="0.6"
      
        @load="wmtsLayerLoad"
      >
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaWmtsLayer>
    </VaBasemap>

    <!-- lods => x -->
    <!--  -->
    <VaGeoserverVectorTileLayer
      :url="vectorUrl"
      :layer-id="layerId"
      :tile-info="tileInfo3857"
      :options-from-capabilities="true"
      :tile-matrix-set-id="tileMatrixSetId"
    ></VaGeoserverVectorTileLayer>
  </VaSceneView>
</template>
