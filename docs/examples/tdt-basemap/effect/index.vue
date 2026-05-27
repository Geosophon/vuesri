<script lang="ts" setup>
import { reactive } from 'vue'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap, __VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { waiting } from '@vunk/core/shared/utils-promise'
import type WebTileLayer from "@arcgis/core/layers/WebTileLayer";

const formData = reactive({
  type: 'img_w' as __VaTdtBasemap.Type,
  anno: false,
})
const basemapLoad: __VaTdtBasemap.OnLoad = async ({
  basemap,
}) => {
  const layer: WebTileLayer = await waiting(() => basemap.baseLayers.getItemAt(0))

  layer.effect = 'invert(30%) sepia(196%) saturate(67%) hue-rotate(309deg) brightness(96%) contrast(105%) opacity(100%)'
  
}
</script>
<template>
<VaMapView :defaultOptions="{
  zoom: 2
}">
  <VaTdtBasemap 
    @load="basemapLoad"
    :type="formData.type" 
    :anno="formData.anno" 
    :spatial-reference="{
      wkid: 3857
    }"
  ></VaTdtBasemap>
</VaMapView>
</template>
