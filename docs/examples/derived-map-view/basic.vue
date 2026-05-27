<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaDerivedMapView } from '@vuesri-core/components/derived-map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { ref } from 'vue'
import type { SceneViewProperties } from "@arcgis/core/views/SceneView";

const viewOptions:SceneViewProperties = {
  zoom: 10,
  center: [116.46, 39.92],
}

const visible = ref(true)

</script>
<template>
  <p>
    <ElButton @click="visible = !visible">
      {{ visible ? '隐藏' : '显示' }}
    </ElButton>
  </p>
  <VaSceneView :default-options="viewOptions">
    <template #before>
      <VaDerivedMapView
        v-if="visible"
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