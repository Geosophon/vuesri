<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import { shallowRef } from 'vue'
import DialogSketchVue from './dialog-sketch.vue'
import type Graphic from "@arcgis/core/Graphic";

const graphics = shallowRef<Graphic[]>([])
</script>
<template>
<VaSceneView :defaultOptions="{
  zoom: 2
}">
  <template #before>
    <DialogSketchVue
      v-model="graphics"
    ></DialogSketchVue>
  </template>
  <VaTdtBasemap 
    :type="'vec_w'"
    :anno="false" 
  
    :spatial-reference="{
      wkid: 3857
    }"
  ></VaTdtBasemap>
  <VaGraphicsLayer :graphics="graphics"></VaGraphicsLayer>
</VaSceneView>
</template>
