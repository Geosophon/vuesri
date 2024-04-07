<script lang="ts" setup>
import { VaSceneView, __VaSceneView } from '@vuesri-core/components/scene-view'
import { Map, Polygon } from '@vuesri-core/arcgis'
import { LocalElevation } from '@vuesri-core/components/terrain-clip'

const map:__esri.Map = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: __esri.SceneViewProperties = {
  map,
}

const localElevation = new LocalElevation({
  geometry: new Polygon({
    rings: [
      [
        [13013563.300632965, 3209781.457826873, 0],
        [13015199.97971089, 3207218.6723877783, 0],
        [13013074.747697141, 3206942.0471610143, 0],
        [13011446.005559763, 3209130.7896831837, 0],
        [13013563.300632965, 3209781.457826873, 0],
      ],
    ],
    spatialReference: {
      wkid: 102100,
    },
  }),
})
map.ground.layers.add(localElevation)

</script>
<template>
  <VaSceneView 
    :default-options="defaultOptions"
  >
  </VaSceneView>
</template>