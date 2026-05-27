<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaGeojsonLayer, __VaGeojsonLayer } from '@vuesri-core/components/geojson-layer'
import { useRequestInterceptor } from '@vuesri-core/composables/config'
import type MapView from "@arcgis/core/views/MapView";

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
  const view = e.view as MapView
  view.goTo(e.layer.fullExtent)
}

</script>
<template>
  <VaMapView
    :default-options="{
      zoom: 2
    }"
  >
    <VaTdtBasemap 
      :type="'vec_w'"
      :anno="false" 
  
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>
    <VaGeojsonLayer
      :geometry-type="'polygon'"
      :url="url"
      @load="layerLoad"
    ></VaGeojsonLayer>
  </VaMapView>
</template>
