<script lang="ts" setup>
import { VaSketch } from '@vuesri-core/components/sketch'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { shallowRef } from 'vue'
import type Graphic from "@arcgis/core/Graphic";

const graphics = shallowRef<Graphic[]>([])

</script>
<template>
<VaSceneView>

  <VaTdtBasemap :spatialReference="{ wkid: 3857 }" :type="'vec_w'"></VaTdtBasemap>
  <VaSketch

    :available-creature-tools="['polygon']"
    :default-options="{
      visibleElements: {
        selectionTools: {
          'lasso-selection': false,
          'rectangle-selection': false
        }
      }
    }"
    v-model="graphics"
  ></VaSketch>

  <template #after>
    graphics: {{ graphics.map(item => item.geometry) }}
  </template>
</VaSceneView>
</template>
