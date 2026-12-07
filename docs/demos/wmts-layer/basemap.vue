<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { VaWmtsLayer, __VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { VaTdtWebTileLayer } from '@vuesri-core/components/tdt-web-tile-layer'
import { demoEnv } from '#e/shared/demo-env'

const baseUrl = `${demoEnv.geoServer}/geoserver/gwc/service/wmts`


const wmtsLayerLoad:__VaWmtsLayer.OnLoad = async (e) => {
  console.log(e)
  await e.layer.when()
  const view = e.view as __esri.MapView
  view.goTo(e.layer.activeLayer.fullExtent)
}

</script>
<template>
  <VaSceneView
    :default-options="{}"
  >
    <VaBasemap>
      <VaTdtWebTileLayer
        :orphan="false"
        :type="'img_w'"
        :spatial-reference="{
          wkid: 3857,
        }"
      >
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaTdtWebTileLayer>

      <VaWmtsLayer
        :url="baseUrl"
        :service-mode="'KVP'"
      
        :active-layer="{
          id: 'cite:lzz3857',
          imageFormat: 'image/png',
          tileMatrixSetId: 'lzz385702'
        }"
        :custom-parameters="{
          layerId: 'cite:lzz3857',
        }"
        :orphan="true"
     
        @load="wmtsLayerLoad"
      >
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaWmtsLayer>
    </VaBasemap>

    <!-- <VaTdtWebTileLayer
      :type="'img_w'"
      :spatial-reference="{
        wkid: 3857,
      }"
    ></VaTdtWebTileLayer> -->
  </VaSceneView>
</template>
