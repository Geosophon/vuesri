<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaGraphic } from '@vuesri-core/components/graphic'
import { computed, ref, shallowRef } from 'vue'
import { Point, PictureMarkerSymbol } from '@vuesri-core/arcgis'

const geoValue =  ref({
  latitude: 30.066146833965956,
  longitude: 121.11044546717469,
})

const geometry = computed(() => {
  return new Point({
    latitude: geoValue.value.latitude,
    longitude: geoValue.value.longitude,
  })
})

// shallowRef(new Point({
//   latitude: 30.066146833965956,
//   longitude: 121.11044546717469,
// })) 


const symbol =  new PictureMarkerSymbol({
  url: import.meta.env.VITE_BASE_URL + '/images/thanks/zzlogo.png',
})

const geometryChange = () => {
  geoValue.value = {
    latitude: 31,
    longitude: 120,
  }
}
</script>
<template>
  <VaMapView
    :default-options="{
      zoom: 2,
      center: [121.11044546717469, 30.066146833965956]
    }"
  >
    <template #before>
      <ElButton @click="geometryChange">
        change
      </ElButton>
    </template>
    <VaTdtBasemap 
      :type="'vec_w'"
      :anno="false" 
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>

    <VaGraphic 
      :geometry="geometry" 
      :symbol="symbol"
    ></VaGraphic>
  </VaMapView>
</template>
