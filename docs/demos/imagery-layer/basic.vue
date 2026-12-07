<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaImageryLayer, __VaImageryLayer } from '@vuesri-core/components/imagery-layer'

import { computed, ref } from 'vue'
import { FormItemRendererSource, VkfForm } from '@vunk/form'
import { setData } from '@vunk/core'
import { Color } from '@vuesri-core/arcgis'
import { FlowRenderer } from '@vuesri-core/arcgis/4.23'
import { demoEnv } from '#e/shared/demo-env'

const url7 = 'https://jiegan.zjsophon.com/server/rest/services/FCFW/wind_sample_20240117_20240117/ImageServer'
const url8 = `${demoEnv.arcgisServerPub}/server/rest/services/FCFW/wind_sample_20240125_20240128/ImageServer`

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
      :url="url8"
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
