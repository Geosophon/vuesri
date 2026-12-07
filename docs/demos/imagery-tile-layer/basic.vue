<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaImageryTileLayer } from '@vuesri-core/components/imagery-tile-layer'
import { computed, ref } from 'vue'

import { FormItemRendererSource, VkfForm } from '@vunk/form'
import { setData } from '@vunk/core'

import { ColorVariable } from '@vuesri-core/arcgis'
import { FlowRenderer } from '@vuesri-core/arcgis/4.23'
import { demoEnv } from '#e/shared/demo-env'

const url = `${demoEnv.imageryServer}/server/rest/services/nb2000/MapServer`

const url2 = 'https://tiledimageservices.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/NLDAS_Hourly_8_30_2021/ImageServer'


const formData = ref({
  // color: 'rgba(255, 0, 0, 0.5)',
  trailWidth: 2,
  density: .5,
})
const renderer = computed(() => {
  const renderer = new FlowRenderer({
    ...formData.value,
    // color: new Color(formData.value.color),
    visualVariables: [
      new ColorVariable({

        field: 'Magnitude',
        stops: [
          { color: [40, 146, 199, 1], value: 0 },
          { color: [160, 194, 155, 1], value: 5 },
          { color: [218, 230, 119, 1], value: 10 },
        ],
      }),
    ],
    
  })
             
  return renderer
})


const formItems: FormItemRendererSource<keyof typeof renderer.value>[] = [
  // {
  //   templateType: 'VkfColorPicker',
  //   prop: 'color',
  //   label: '颜色',
  //   showAlpha: true,
  //   colorFormat: 'rgba',
  // },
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

  {
    templateType: 'VkfInputNumber',
    prop: 'density',
    label: '密度',
    max: 1,
    min: 0,
    step: 0.1,
  },

  
]

</script>
<template>
  <VaMapView
    :default-options="{
      zoom: 2,
      center: [-103.81709716068798, 40.54343533248475 ]
    }"
  >
    <template #before>
      <VkfForm
        :form-items="formItems"
        :data="formData"
        @setData="setData(formData, $event)"
      ></VkfForm>
    </template>
    <VaTdtBasemap 
      :type="'vec_w'"
      :anno="false" 
  
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>
    <VaImageryTileLayer
      :effect="[]"
      :url="url"
      :renderer="renderer"
    ></VaImageryTileLayer>
  </VaMapView>
</template>
