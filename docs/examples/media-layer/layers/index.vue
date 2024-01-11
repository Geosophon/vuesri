<script lang="ts" setup>
import { VaGeojsonLayer, __VaGeojsonLayer } from '@vuesri-core/components/geojson-layer'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaPopupTemplate } from '@vuesri-core/components/popup-template'
import { VaFeaturePopupLayer } from '@vuesri-core/components/feature-popup-layer'
import JpgLayer from './jpg-layer.vue'
const url =  import.meta.env.VITE_BASE_URL + '/data/cell.json'

const layerLoad:__VaGeojsonLayer.OnLoad = async (e) => {
  const view = e.view as __esri.MapView
  await e.layer.when()
  console.log(e.layer)
  view.goTo(e.layer.fullExtent)
}
const layerClick:__VaGeojsonLayer.OnClick = ({ result }) => {
  console.log(result)
}
const layerPointerMove: __VaGeojsonLayer.OnPointerMove = (e) => {
  console.log(e)
}
</script>
<template>
  <VaMapView>
    <VaTdtBasemap></VaTdtBasemap>
    <JpgLayer></JpgLayer>
    <VaGeojsonLayer
      :cursor="'pointer'"
      :geometry-type="'polygon'"
      :url="url"
      @click="layerClick"
      @load="layerLoad"
      @pointerMove="layerPointerMove"
    >
      <VaPopupTemplate>
        <template #default="{attributes}">
          {{ attributes }}
        </template>
      </VaPopupTemplate>

      <VaFeaturePopupLayer>
        <template #default="{attributes}">
          {{ attributes }}
        </template>
      </VaFeaturePopupLayer>
    </VaGeojsonLayer>
  </VaMapView>
</template>
