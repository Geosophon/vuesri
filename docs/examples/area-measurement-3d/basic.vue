<script lang="ts" setup>
import { VaSceneView, __VaSceneView } from '@vuesri-core/components/scene-view'
import { Map } from '@vuesri-core/arcgis'
import { VaAreaMeasurement3d } from '@vuesri-core/components/area-measurement-3d'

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
    <VaAreaMeasurement3d
      :position="'top-right'"
    ></VaAreaMeasurement3d>
  </VaSceneView>
</template>