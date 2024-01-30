<script lang="ts" setup>
import { VaTdtWmtsLayer } from '@vuesri-core/components/tdt-wmts-layer'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { VaServerFeatureLayer, __VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'
import { VaGeojsonLayer, __VaGeojsonLayer } from '@vuesri-core/components/geojson-layer'
import { useRequestInterceptor } from '@vuesri-core/composables/config'
import { VaTdtWebTileLayer } from '@vuesri-core/components/tdt-web-tile-layer'
const base = import.meta.env.BASE_URL
// { code: 200, data: GeoJSON }
const url = window.origin + base + 'data/cellwrap.json'

const { interceptorToggle } = useRequestInterceptor({
  urls: [ url ],
  before (e) {
    // 自定义请求头
    e.requestOptions.headers = {
      'vuersi': 'v1.0.3',
    }
  },
  after (res) {
  
    res.data = res.data.data
  },
})
// 开启拦截器，将在 onBeforeUnmount 时自动移除
interceptorToggle.add()


const layerLoad:__VaGeojsonLayer.OnLoad = async  (e) => {
  await e.layer.when()
  const view = e.view as __esri.MapView
  view.goTo(e.layer.fullExtent)
  console.log(e.layer.fullExtent)
}


</script>
<template>
  <VaMapView>
    <VaBasemap>
      <VaTdtWmtsLayer 
        :token="'ea84c6c360a5c297f06e8c8c568ea337'" 
        :type="'img_w'" 
        :orphan="true"
      >
        <VaBasemapBaseLayers />
      </VaTdtWmtsLayer>

      <!-- <VaTdtWmtsLayer
        :type="'cia_w'"
        :orphan="true"
        :token="'ea84c6c360a5c297f06e8c8c568ea337'"
      >
        <VaBasemapBaseLayers />
      </VaTdtWmtsLayer> -->
    </VaBasemap>

    <!-- <VaTdtWebTileLayer
      :type="'vec_w'"
      :spatial-reference="{
        wkid: 102100
      }"
    >
    </VaTdtWebTileLayer> -->

    <!-- <VaTdtWmtsLayer 
      :token="'ea84c6c360a5c297f06e8c8c568ea337'" 
      :type="'img_w'" 
    >
    </VaTdtWmtsLayer> -->

    <!-- <VaServerFeatureLayer 
      :url="'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0'"
      :spatial-reference="{
        wkid: 102100
      }"
      @load="layerLoad"
    >
    </VaServerFeatureLayer> -->
  </VaMapView>
</template>
