<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaMapView } from '@vuesri/core'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaViewWhen } from '@vuesri-core/components/view-when'
import TestView from './test3.vue'
</script>
<template>
  <VaMapView>
    <VaTdtBasemap 
      :type="'vec_c'"
      :anno="false" 
      
      :spatial-reference="{
        wkid: 4490
      }"
    ></VaTdtBasemap>

    <!-- <VaViewWhen>
      <TestView></TestView>
    </VaViewWhen> -->

    <TestView></TestView>
  </VaMapView>
</template>
