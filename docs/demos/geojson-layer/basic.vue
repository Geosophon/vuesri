<script lang="ts" setup>
import { VaGeojsonLayer, __VaGeojsonLayer } from '@vuesri-core/components/geojson-layer'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { SimpleMarkerSymbol, SimpleRenderer } from '@vuesri-core/arcgis'
import { VaPopupTemplate } from '@vuesri-core/components/popup-template'

/* Reference in memory geojson data by a blob url */
const geojson = {
  type: 'FeatureCollection',
  features: [
    {
      'type': 'Feature',
      
      'geometry': {
        'type': 'Point',
        'coordinates': [125.6, 10.1],
      },
      'properties': {
        'name': 'Dinagat Islands',
      },
    },
  ],
}
const blob = new Blob([JSON.stringify(geojson)], {
  type: 'application/json',
})
const url = URL.createObjectURL(blob)
/* end of Reference in memory geojson data by a blob url */

const renderer =  new SimpleRenderer({
  symbol: new SimpleMarkerSymbol({
    color: [226, 119, 40],
    outline: {
      color: [255, 255, 255],
      width: 2,
    },
  }),
})



const layerClick:__VaGeojsonLayer.OnClick = ({ result }) => {
  console.log(result)
}

</script>
<template>
  <VaMapView
    :default-options="{
      center: [125.6, 10.1],
      zoom: 9
    }"
  >
    <VaTdtBasemap></VaTdtBasemap>
    <VaGeojsonLayer
      :cursor="'pointer'"
      :geometry-type="'point'"
      :url="url"
      :renderer="renderer"
      @click="layerClick"
    >
      <VaPopupTemplate>
        <template #default="{attributes}">
          {{ attributes.name }}
        </template>
      </VaPopupTemplate>
    </VaGeojsonLayer>
  </VaMapView>
</template>
