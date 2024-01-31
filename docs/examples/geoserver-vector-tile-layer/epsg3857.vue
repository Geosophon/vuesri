<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaSceneView } from  '@vuesri-core/components/scene-view'
import { VaGeoserverVectorTileLayer } from '@vuesri-core/components/geoserver-vector-tile-layer'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { Style } from 'mapbox-gl'
import { VaWmtsLayer, __VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { shallowReactive, shallowRef } from 'vue'
const baseUrl = 'http://192.168.110.252:9000/geoserver/gwc/service/wmts'


const tileMatrixSetReflect = shallowReactive(
  {} as Record<string, __esri.TileMatrixSet>,
)

const tileMatrixSetId = 'EPSG:3857'
const fullExtent = shallowRef<__esri.Extent>()

const wmtsLayerLoad:__VaWmtsLayer.OnLoad = async (e) => {
  console.log('e: ',e)
  await e.layer.when()
  const view = e.view as __esri.MapView
  await view.when()

  view.goTo(e.layer.activeLayer.fullExtent)
  fullExtent.value = e.layer.activeLayer.fullExtent

  console.log('fullExtent', e.layer.activeLayer.fullExtent)
  e.layer.activeLayer.tileMatrixSets.forEach(item => {
    tileMatrixSetReflect[item.id] = item
  })
  console.log('tileMatrixSetReflect: ',tileMatrixSetReflect)
}


const vectorUrl = 'http://192.168.110.252:9000/geoserver/gwc/service/wmts'

</script>
<template>
  <VaSceneView
    :default-options="{
      spatialReference: {
        wkid: 3857
      }
    }"
  >
    <VaTdtBasemap
      :spatial-reference="{
        wkid: 3857
      }"
      :type="'img_w'"
    ></VaTdtBasemap>


    <VaGeoserverVectorTileLayer
      v-if="tileMatrixSetReflect[tileMatrixSetId]?.tileInfo"
      :url="vectorUrl"
      :layer-id="'cite:V20240130-000001-P0'"
      :tile-matrix-set-id="tileMatrixSetId"
      :full-extent="fullExtent"
      :tile-info="tileMatrixSetReflect[tileMatrixSetId].tileInfo"
    ></VaGeoserverVectorTileLayer>


    <VaWmtsLayer
      :url="vectorUrl"
      :service-mode="'KVP'"
      :active-layer="{
        id: 'cite:V20240130-000001-P0',
        imageFormat: 'image/png',
        tileMatrixSetId: tileMatrixSetId
      }"
      :custom-parameters="{
        format: 'image/png',
        layerId: 'cite:V20240130-000001-P0'
      }"
      :opacity="1"
      :overwrite-capabilities="{
        replaceTileMatrixSets: [
          {
            find:tileMatrixSetId,
            replacement: 'PM'
          }
        ]
      }"
      @load="wmtsLayerLoad"
    >
    </VaWmtsLayer>
  </VaSceneView>
</template>
