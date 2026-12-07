<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaWmtsLayerOnClick, __VaWmtsLayerOnClick } from '@vuesri-core/components/wmts-layer-on-click'
import { VaWmtsLayer, __VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { demoEnv } from '#e/shared/demo-env'

const baseWmtsUrl = `${demoEnv.zzServer}/zzserver/gwc/service/wmts`

const layerName = 'D20231018-000009'
const workspace = 'dev'

const wmtsLayerLoad: __VaWmtsLayer.OnLoad = (e) => {
  const view = e.view as __esri.MapView
  console.log('wmtsLayerLoad', e.layer)
  e.layer.when().then(() => {
    if (e.layer.activeLayer?.fullExtent) {
      view.goTo(e.layer.activeLayer.fullExtent)
    }
      
  })
}

const layerClick: __VaWmtsLayerOnClick.OnClick = (e) => {
  console.log('layerClick', e)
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

    <!-- 
      :active-layer="{
        id: `${workspace}:${layerName}`,
      }"

   -->
    <VaWmtsLayer 
      :url="baseWmtsUrl" 
      :title="'testLayer'"
      :service-mode="'KVP'"

      @load="wmtsLayerLoad"
    >
      <VaWmtsLayerOnClick
        @click="layerClick"
      ></VaWmtsLayerOnClick>
    </VaWmtsLayer>
  </VaMapView>
</template>
