<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { Map } from '@vuesri-core/arcgis'
import { VaNavigationToggle } from '@vuesri-core/components/navigation-toggle'
import PanEvent from './pan-event.vue'
import type { SceneViewProperties } from "@arcgis/core/views/SceneView";
import type arcgisCoreMap from "@arcgis/core/Map";

const map:arcgisCoreMap = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: SceneViewProperties = {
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