<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaDerivedSceneView } from '@vuesri-core/components/derived-scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'

const viewOptions:__esri.MapViewProperties = {
  zoom: 10,
  center: [116.46, 39.92],
}
</script>
<template>
  <VaMapView :default-options="viewOptions">
    <template #before>
      <VaDerivedSceneView
        :pointer-events="'auto'"
        :synchronization="'two-way'"
      >
        <VaTdtBasemap
          type="ter_w"
          :spatial-reference="{
            wkid: 3857
          }"
        ></VaTdtBasemap>
      </VaDerivedSceneView>
    </template>

    <VaTdtBasemap
      type="img_w"
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>


    <template #after>
      <VaDerivedSceneView
        :pointer-events="'auto'"
        :synchronization="'two-way'"
      >
        <VaTdtBasemap
          type="vec_w"
          :spatial-reference="{
            wkid: 3857
          }"
        ></VaTdtBasemap>
      </VaDerivedSceneView>
    </template>
  </VaMapView>
</template>