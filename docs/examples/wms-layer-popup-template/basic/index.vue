<script lang="ts" setup>
import { Media, setData } from '@vunk/core'
import { __VkfForm, VkfForm } from '@vunk/form'
import { ref, shallowReactive } from 'vue'
import { rLayers as rLayersApi, geoserver } from './request'
import { VaPopupTemplate, VaSceneView, VaTdtBasemap, VaWmsLayer, __VaWmsLayer } from '@vuesri/core'
import { VaWmsLayerPopupTemplate } from '@vuesri-core/components/wms-layer-popup-template'
import type SceneView from "@arcgis/core/views/SceneView";

const layerLoad: __VaWmsLayer.OnLoad = async (e) => {
  const view = e.view as SceneView
  await e.layer.when()
  view.goTo(e.layer.fullExtent)
}

/* layerName select */
const layerNameOptions = ref<Media[]>([])
const formItems = ref<__VkfForm.FormItem[]>([
  {
    templateType: 'VkfSelect',
    prop: 'name',
    filterable: true,
    options: layerNameOptions as unknown as Media[],
  },
])
const capabilitiesState = shallowReactive({
  name: 'pub:O3_predict_20220301',
}) 
rLayers()
function rLayers () {
  rLayersApi().then(res => {
    layerNameOptions.value = res.map((v) => {
      return {
        label: v.name,
        value: v.name,
      }
    })
  })
}
/* layerName select end */


</script>
<template>
<VaSceneView>
  <template #before>
    <VkfForm 
      :formItems="formItems"
      :data="capabilitiesState"
      @setData="setData(capabilitiesState, $event)"
    ></VkfForm>
  </template>

  <VaTdtBasemap 
    :type="'vec_c'"
    :anno="false" 
    :spatial-reference="{
      wkid: 4490
    }"
  ></VaTdtBasemap>

  <VaWmsLayer
    :url="geoserver + '/ows'"
    @load="layerLoad"
    :sublayers="[
      {
        name: capabilitiesState.name,
        queryable: true,
        popupEnabled: true,
      }
    ]"
  >
    <VaPopupTemplate :orphan="true">
      <template #plugins>
        <VaWmsLayerPopupTemplate></VaWmsLayerPopupTemplate>
      </template>
      
      <template #default="{attributes}">
        {{  attributes  }}
      </template>


    </VaPopupTemplate>
  </VaWmsLayer>

</VaSceneView>
</template>
