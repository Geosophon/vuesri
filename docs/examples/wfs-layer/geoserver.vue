<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaWfsLayer, __VaWfsLayer } from '@vuesri-core/components/wfs-layer'
import { VaPopupTemplate } from '@vuesri-core/components/popup-template'
import type MapView from "@arcgis/core/views/MapView";

const url = 'http://192.168.110.252:9000/geoserver/dev/wfs'
// const url2 = 'http://192.168.110.9:11000/sstd/dev/wfs'
const name = 'dev:V20240207-000010-P8'
const layerLoad: __VaWfsLayer.OnLoad = async (e) => {
  const view = e.view as MapView
  await e.layer.when()
  view.goTo(e.layer.fullExtent)
}
const layerClick: __VaWfsLayer.OnClick = async (e) => {
  console.log(e.result)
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
  
    <VaWfsLayer
      :url="url"
      :name="name"
      :geometry-type="'polygon'"
      :popup-enabled="true"
      @load="layerLoad"
      @click="layerClick"
    >
      <VaPopupTemplate>
        <template
          #default="{
            attributes
          }"
        >
          {{ attributes }}
        </template>
      </VaPopupTemplate>
    </VaWfsLayer>
  </VaMapView>
</template>
