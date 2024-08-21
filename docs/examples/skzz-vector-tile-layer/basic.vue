<script lang="ts" setup>
import { VaSkzzVectorTileLayer, __VaSkzzVectorTileLayer } from '@vuesri-core/components/skzz-vector-tile-layer'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { __VkfForm, VkfForm } from '@vunk/form'
import { setData } from '@vunk/core'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { CirclePaint } from 'mapbox-gl'

const formData = {
  url: 'http://t1.zjsophon.com:10000/zz/zz-mapServer/mapServer/layer',
  layerName: 'V20240819-000001-P0',
  token: '15aeede76c78ff3ba55d89aabbb751b1',
}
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
  // console.log('layerLoad')
  const view = e.view as __esri.SceneView
  await view.when()
  await e.layer.when()

  console.log(e.layer.fullExtent)

  view.goTo(e.layer.fullExtent)
  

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
      @load="layerLoad"
    ></VaSkzzVectorTileLayer>
  </VaSceneView>
</template>