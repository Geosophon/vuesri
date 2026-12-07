<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { __VaWmsLayer, VaWmsLayer } from '@vuesri-core/components/wms-layer'
import { demoEnv } from '#e/shared/demo-env'
const url = `${demoEnv.supermapIserver}/iserver/services/map-cs-2/wms130`

const layerLoad: __VaWmsLayer.OnLoad = async (e) => {

  await e.layer.when()

  const view = e.view as __esri.SceneView
  view.goTo(e.layer.sublayers.at(0).fullExtent)



}
</script>
<template>
  <VaSceneView>
    <VaTdtBasemap 
      :type="'vec_w'"
      :anno="false" 
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>

    <VaWmsLayer
      :url="url"
      :sublayers="[
        {
          name: 'stbhhx',
          visible: true,
          queryable: true,
          popupEnabled: true,
        }
      ]"
      @load="layerLoad"
    >
    </VaWmsLayer>
  </VaSceneView>
</template>
