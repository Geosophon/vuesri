<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { Map } from '@vuesri-core/arcgis'
import { VaViewWhen } from '@vuesri-core/components/view-when'
import { VaSketch } from '@vuesri-core/components/sketch'
const map:__esri.Map = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: __esri.SceneViewProperties = {
  map,
}

</script>
<template>
  <VaSceneView 
    :default-options="defaultOptions"
  >
    <template #after>
      <VaViewWhen>
        <VaSketch></VaSketch>
      </VaViewWhen>
    </template>
  </VaSceneView>
</template>