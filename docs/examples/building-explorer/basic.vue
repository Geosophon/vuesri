<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaBuildingSceneLayer, __VaBuildingSceneLayer } from '@vuesri-core/components/building-scene-layer'
import { VaSlice } from '@vuesri-core/components/slice'
import { FormItemRendererSource, VkfForm } from '@vunk/form'
import { reactive } from 'vue'
import { setData } from '@vunk/core'
import { VaViewWhen } from '@vuesri-core/components/view-when'
import { VaBuildingExplorer } from '@vuesri-core/components/building-explorer'
import { Deferred } from '@vunk/core/shared/utils-promise'
import type BuildingSceneLayer from "@arcgis/core/layers/BuildingSceneLayer";

const url = 'https://tiles.arcgis.com/tiles/V6ZHFr6zdgNZuVG0/arcgis/rest/services/BSL__4326__US_Redlands__EsriAdminBldg_PublicDemo/SceneServer'

const viewModel = reactive({
  tiltEnabled: false,
})

const formItems: FormItemRendererSource[] = [
  {
    templateType: 'VkfSwitch',
    prop: 'tiltEnabled',
    label: '倾斜启用',
  },
]
const layerDef = new Deferred<BuildingSceneLayer>()
const layerLoad:__VaBuildingSceneLayer.OnLoad = async ({
  view, layer,
}) => {
  await layer.when()
  view.goTo(layer.fullExtent)
  layerDef.resolve(layer)
}
</script>
<template>
<VaSceneView :defaultOptions="{
  zoom: 2
}">
  <template #before>
    <VkfForm
      :formItems="formItems"
      :data="viewModel"
      @setData="setData(viewModel, $event)"
    ></VkfForm>
  </template>
  <VaTdtBasemap 
    :type="'vec_w'"
    :anno="false" 
    :spatial-reference="{
      wkid: 3857
    }"
  ></VaTdtBasemap>

  <VaBuildingSceneLayer 
    :url="url"
    @load="layerLoad"
    :title="'building-scene-layer'"
  >
  </VaBuildingSceneLayer>

  <VaSlice 
    :position="'top-left'"
    :viewModel="viewModel"
  ></VaSlice>
  <VaViewWhen>
    <template #default="{ getLayerByTitle }">
      <VaBuildingExplorer
        :position="'top-right'"
        :defaultOptions="{
          visibleElements: {
            disciplines: true,
            phases: true,
            levels: true
          }
        }"
        :layers="[getLayerByTitle('building-scene-layer')]"
      >
      </VaBuildingExplorer>
    </template>

  </VaViewWhen>

</VaSceneView>
</template>
