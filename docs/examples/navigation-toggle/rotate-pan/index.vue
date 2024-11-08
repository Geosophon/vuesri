<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { Map } from '@vuesri-core/arcgis'
import { VaNavigationToggle } from '@vuesri-core/components/navigation-toggle'
import PanEvent from './pan-event.vue'

const map:__esri.Map = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: __esri.SceneViewProperties = {
  map,

  navigation: {
    momentumEnabled: false,
  },
}

</script>
<template>
  <VaSceneView 
    :default-options="defaultOptions"
  >
    <VaNavigationToggle
      :visible="false"
      :navigation-mode="'rotate'"
    ></VaNavigationToggle>

    <PanEvent></PanEvent>
  </VaSceneView>
</template>