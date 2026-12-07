<script lang="ts" setup>
import { VaTileLayer, __VaTileLayer } from '@vuesri-core/components/tile-layer'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import SublayerLog from './sublayer-log.vue'
import { demoEnv } from '#e/shared/demo-env'
const layerLoad:__VaTileLayer.OnLoad = async (e) => {
  const view = e.view as __esri.SceneView
  const layer = e.layer
  await layer.when()
  view.goTo(layer.fullExtent)
}
</script>
<template>
  <VaSceneView>
    <template #after>

      <VaTileLayer :url="`${demoEnv.arcgisServerPub}/arcgis/rest/services/SBWB/NB_DT3857/MapServer`"
        @load="layerLoad"
      >
        <template #when>
          <SublayerLog></SublayerLog>
        </template>
      </VaTileLayer>

    </template>
  </VaSceneView>
</template>
