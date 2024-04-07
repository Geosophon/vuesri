<script lang="ts" setup>
import { __VaGeojsonLayer } from '@vuesri-core/components/geojson-layer'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import JpgLayer from './jpg-layer.vue'


</script>
<template>
  <VaSceneView>
    <VaTdtBasemap
      :type="'vec_w'"
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>
    <JpgLayer></JpgLayer>
  </VaSceneView>
</template>
