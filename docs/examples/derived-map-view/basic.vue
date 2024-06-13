<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaDerivedMapView } from '@vuesri-core/components/derived-map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'

const viewOptions:__esri.SceneViewProperties = {
  zoom: 10,
  center: [116.46, 39.92],
}
</script>
<template>
  <VaSceneView :default-options="viewOptions">
    <template #before>
      <VaDerivedMapView
        :pointer-events="'auto'"
        :synchronization="'two-way'"
      >
        <VaTdtBasemap
          type="ter_w"
          :spatial-reference="{
            wkid: 3857
          }"
        ></VaTdtBasemap>
      </VaDerivedMapView>
    </template>

    <VaTdtBasemap
      type="img_w"
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>


    <template #after>
      <VaDerivedMapView
        :pointer-events="'auto'"
        :synchronization="'two-way'"
      >
        <VaTdtBasemap
          type="vec_w"
          :spatial-reference="{
            wkid: 3857
          }"
        ></VaTdtBasemap>
      </VaDerivedMapView>
    </template>
  </VaSceneView>
</template>