<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaZoom } from '@vuesri-core/components/zoom'
</script>
<template>
<VaMapView :defaultOptions="{
  zoom: 2
}">
  <VaTdtBasemap 
    :type="'vec_w'"
    :anno="false" 
  
    :spatial-reference="{
      wkid: 3857
    }"
  ></VaTdtBasemap>
  <VaZoom
    :position="'top-trailing'"
  ></VaZoom>
</VaMapView>
</template>
