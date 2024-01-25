<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { VaWmtsLayer, __VaWmtsLayer } from '@vuesri-core/components/wmts-layer'

const baseUrl = 'http://192.168.110.252:9000/geoserver/gwc/service/wmts'


const wmtsLayerLoad:__VaWmtsLayer.OnLoad = async (e) => {
  await e.layer.when()
  const view = e.view as __esri.MapView
  view.goTo(e.layer.activeLayer.fullExtent)
}

</script>
<template>
  <VaSceneView
    :default-options="{
      spatialReference: {
        wkid: 900913,
        
      },
    }"
  >
    <VaBasemap>
      <!-- 设置图层待挂载 -->
      <VaWmtsLayer
        :orphan="true"
        :url="baseUrl"
        :service-mode="'KVP'"
        :active-layer="{
          id: 'cite:lzz0',
          imageFormat: 'image/png',
          tileMatrixSetId: 'EPSG:900913'
        }"
        :custom-parameters="{
          layerId: 'cite:lzz0'
        }"
        @load="wmtsLayerLoad"
      >
        <!-- 使用插件挂载到 basemap.baselayers  -->
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaWmtsLayer>
    </VaBasemap>
  </VaSceneView>
</template>
