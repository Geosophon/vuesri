<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { Map } from '@vuesri-core/arcgis'
import { VaDirectLineMeasurement3d } from '@vuesri-core/components/direct-line-measurement-3d'
import { ref } from 'vue'
import type { SceneViewProperties } from "@arcgis/core/views/SceneView";
import type arcgisCoreMap from "@arcgis/core/Map";

const map:arcgisCoreMap = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: SceneViewProperties = {
  map,
}

const flag = ref(false)

</script>
<template>
  <p>
    <ElButton @click="flag = !flag">
      {{ flag ? 'Hide' : 'Show' }}
    </ElButton>
  </p>
  <VaSceneView 
    :default-options="defaultOptions"
  >
    <VaDirectLineMeasurement3d
      v-if="flag"
      :position="'top-right'"
    ></VaDirectLineMeasurement3d>
  </VaSceneView>
</template>