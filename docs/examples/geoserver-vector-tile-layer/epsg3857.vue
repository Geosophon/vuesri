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
const baseUrl = 'http://192.168.110.252:9000/geoserver/gwc/service/wmts'


const tileMatrixSetReflect = shallowReactive(
  {} as Record<string, __esri.TileMatrixSet>,
)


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

const tileMatrixSetId = 'lzz385702'
const vectorUrl = 'http://192.168.110.252:9000/geoserver/gwc/service/wmts'
const layerId = 'cite:lzz3857'
// http://192.168.110.252:9000/geoserver/gwc/service/wmts?REQUEST=GetTile&SERVICE=WMTS&VERSION=1.0.0&LAYER=cite:lzz3857&STYLE=&TILEMATRIX=lzz385702:4&TILEMATRIXSET=lzz385702&FORMAT=application/vnd.mapbox-vector-tile&TILECOL=9&TILEROW=8

</script>
<template>
  <VaSceneView>
    <VaBasemap>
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

    <VaGeoserverVectorTileLayer
      v-if="tileMatrixSetReflect[tileMatrixSetId]?.tileInfo && fullExtent"
      :url="vectorUrl"
      :layer-id="layerId"
      :tile-matrix-set-id="tileMatrixSetId"
      :full-extent="fullExtent"
      :tile-info="tileMatrixSetReflect[tileMatrixSetId].tileInfo"
    ></VaGeoserverVectorTileLayer>
  </VaSceneView>

  <VaSceneView>
    <VaBasemap>
      <VaGeoserverVectorTileLayer
        v-if="tileMatrixSetReflect[tileMatrixSetId]?.tileInfo && fullExtent"
        :url="vectorUrl"
        :layer-id="layerId"
        :tile-matrix-set-id="tileMatrixSetId"
        :full-extent="fullExtent"
        :tile-info="tileMatrixSetReflect[tileMatrixSetId].tileInfo"
        :orphan="true"
      >
        <VaBasemapBaseLayers />
      </VaGeoserverVectorTileLayer>
    </VaBasemap>
  </VaSceneView>
</template>
