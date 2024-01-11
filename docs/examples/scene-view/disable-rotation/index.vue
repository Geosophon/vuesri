<script lang="ts" setup>
import { VaSceneView, __VaSceneView } from '@vuesri-core/components/scene-view'
import { Map } from '@vuesri-core/arcgis'
import CoreVue from './core.vue'
const map:__esri.Map = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: __esri.SceneViewProperties = {
  map,
}

</script>
<template>
  <VaSceneView 
    :defaultOptions="defaultOptions"
  >
    <CoreVue></CoreVue>
  </VaSceneView>
</template>