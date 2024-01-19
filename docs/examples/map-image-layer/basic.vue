<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaMapImageLayer, __VaMapImageLayer } from '@vuesri-core/components/map-image-layer'
import { computed, ref } from 'vue'
import { Color, FlowRenderer } from '@vuesri-core/arcgis'
const url2 = 'https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer'
const url1 = 'https://skzz.cn/server/rest/services/lzztest/lz3334433/MapServer'

const layerLoad:__VaMapImageLayer.OnLoad = async (e) => {
  const view = e.view as __esri.MapView
  console.log(e.layer, 'layer')
  await e.layer.when()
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
  
    <VaMapImageLayer
      :url="url1"
      :sublayers="[
        {
          id: 0,
          visible: true,
          opacity: 0.9,
        },
        {
          id: 1,
          visible: true,
          opacity: 0.5,
        }
      ]"
      @load="layerLoad"
    >
    </VaMapImageLayer>
  </VaMapView>
</template>
