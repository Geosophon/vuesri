<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaImageryLayer, __VaImageryLayer } from '@vuesri-core/components/imagery-layer'

import { computed, ref } from 'vue'
import { FormItemRendererSource, VkfForm } from '@vunk/form'
import { setData } from '@vunk/core'

import { ColorVariable, FlowRenderer, Color } from '@vuesri-core/arcgis'

const url1 = 'https://skzz.cn/server/rest/services/lzz122604/ImageServer'
const url2 = 'https://skzz.cn/server/rest/services/FCFW/fc_20231226/ImageServer'
const url3 = 'https://tiledimageservices.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/NLDAS_Hourly_8_30_2021/ImageServer'
const url4 = 'https://skzz.cn/server/rest/services/LZZ122502/ImageServer'
const url5 = 'https://skzz.cn/server/rest/services/FCFW/2023-12-27-10/ImageServer'

const formData = ref({
  color: 'rgba(255, 0, 0, 0.5)',
  trailWidth: 4,
})
const renderer = computed(() => {
  const renderer = new FlowRenderer({
    ...formData.value,
    color: new Color(formData.value.color),
    
  })
  return renderer
})

const layerLoad: __VaImageryLayer.OnLoad = async (e) => {
  const view = e.view as __esri.MapView
  await e.layer.when()
  view.goTo(e.layer.fullExtent)
}


const formItems: FormItemRendererSource<keyof typeof renderer.value>[] = [
  {
    templateType: 'VkfColorPicker',
    prop: 'color',
    label: '颜色',
    showAlpha: true,
    colorFormat: 'rgba',
  },
  {
    templateType: 'VkfInputNumber',
    prop: 'trailWidth',
    label: '轨迹宽度',
  },
  {
    templateType: 'VkfInputNumber',
    prop: 'trailLength',
    label: '轨迹长度',
  },
  {
    templateType: 'VkfInputNumber',
    prop: 'flowSpeed',
    label: '流速',
  },

  {
    templateType: 'VkfInputNumber',
    prop: 'maxPathLength',
    label: '最大路径长度',
  },
  
]
</script>
<template>
  <VaMapView
    :default-options="{
      zoom: 2
    }"
  >
    <VaTdtBasemap 
      :type="'vec_w'"
      :anno="false" 
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>
    <VaImageryLayer
      :renderer="renderer"
      :url="url5"
      @load="layerLoad"
    >
    </VaImageryLayer>

    <template #before>
      <VkfForm
        :form-items="formItems"
        :data="formData"
        @setData="setData(formData, $event)"
      ></VkfForm>
    </template>
  </VaMapView>
</template>
