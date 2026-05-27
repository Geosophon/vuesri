<script lang="ts" setup>
import { VaSkzzVectorTileLayer, __VaSkzzVectorTileLayer } from '@vuesri-core/components/skzz-vector-tile-layer'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { __VkfForm, VkfForm } from '@vunk/form'
import { setData } from '@vunk/core'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { CirclePaint } from 'mapbox-gl'
import { reactive } from 'vue'
import type SceneView from "@arcgis/core/views/SceneView";

const formData = reactive({
  url: 'http://192.168.110.151:33334/zz-mapServer/mapServer/layer',
  layerName: 'V20240605-000003-P3',
  token: 'EAD28020541B4DD1A30C3FE257FB8C369563VEMZVK1YXUJT',
}) 
const formItems: __VkfForm.FormItem[] = [
  {
    templateType: 'VkfInput',
    label: 'url',
    prop: 'url',
  },
  {
    templateType: 'VkfInput',
    label: '图层名称',
    prop: 'layerName',
  },
  {
    templateType: 'VkfInput',
    label: 'token',
    prop: 'token',
  },
]

const paint: CirclePaint = {
  'circle-color': '#ff0000',
}


const layerLoad: __VaSkzzVectorTileLayer.OnLoad = async (e) => {

  const view = e.view as SceneView
  await view.when()
  await e.layer.when()

  const fullExtent = e.layer.capabilitiesResponse.fullExtent

  view.goTo(fullExtent)

}

const layerClick: __VaSkzzVectorTileLayer.OnClick = async (e) => {
  console.log(e.requestResponse?.data, 'e.requestResponse.data')
  
}


</script>
<template>
  <VaSceneView>
    <template #before>
      <VkfForm
        :form-items="formItems"
        :data="formData"
        @set-data="setData(formData, $event)"
      ></VkfForm>
    </template>

    <VaTdtBasemap
      :type="'img_w'"
      :spatial-reference="{
        wkid: 3857,
      }"
    ></VaTdtBasemap>

    <VaSkzzVectorTileLayer
      v-if="formData.layerName"
      :url="formData.url"
      :layer-name="formData.layerName"
      :token="formData.token"
      :paint="paint"
      :queryable="true"
      @load="layerLoad"
      @click="layerClick"
    ></VaSkzzVectorTileLayer>
  </VaSceneView>
</template>