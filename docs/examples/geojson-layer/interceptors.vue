<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaGeojsonLayer, __VaGeojsonLayer } from '@vuesri-core/components/geojson-layer'
import { esriConfig } from '@vuesri-core/arcgis'

esriConfig.request.interceptors?.push({
  urls: [
    'http://183.249.87.107:21000/api/kmlrms/http/oneMap/stockpilePlanQuery/1',
  ],
  before (e) {
    e.requestOptions.headers = {
      'authorization': '8B158F24E8F042E5B04623F5FFFA1365EWWP38PBKVHVPSPY',
    }
    console.log('request before', e)
  },
  after (res) {
    console.log(res, 'request after')
    res.data = res.data.data
  },
})
const layerLoad:__VaGeojsonLayer.OnLoad = async  (e) => {
  await e.layer.when()
  const view = e.view as __esri.MapView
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
      :url="'http://183.249.87.107:21000/api/kmlrms/http/oneMap/stockpilePlanQuery/1?f=json'"
      @load="layerLoad"
    ></VaGeojsonLayer>
  </VaMapView>
</template>
