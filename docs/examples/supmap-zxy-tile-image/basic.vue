<script lang="ts" setup>
import { reactive } from 'vue'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaSupmapZxyTileImage } from '@vuesri-core/components/supmap-zxy-tile-image'
import { Point } from '@vuesri-core/arcgis'
import { VkfForm, __VkfForm } from '@vunk/form'
import { setData } from '@vunk/core'
import { VaTdtWebTileLayer } from '@vuesri-core/components/tdt-web-tile-layer'
import type { SceneViewProperties } from "@arcgis/core/views/SceneView";

const url = 'https://iserver.supermap.io' + '/iserver/services/map-china400/rest/maps/China/zxyTileImage'



const formData = reactive({
  url: url,
  transparent: true,
  format: 'png',
})

const formItems:__VkfForm.FormItem[] = [
  {
    templateType: 'VkfInput',
    label: 'url',
    prop: 'url',
  },
  {
    templateType: 'VkfSwitch',
    label: 'transparent',
    prop: 'transparent',
  },
  {
    templateType: 'VkfInput',
    label: 'format',
    prop: 'format',
  },
]

const viewOptions:SceneViewProperties = {
  center: new Point({
    // 	( 12130197.55 , 4759755.03 )
    x: 12130197.55,
    y: 4759755.03,
    spatialReference: {
      wkid: 3857,
    },
  }),
  zoom: 16,
}


</script>
<template>
  <VaSceneView :default-options="viewOptions">
    <template #before>
      <VkfForm
        :form-items="formItems"
        :data="formData"
        @set-data="setData(formData, $event)"
      >
      </VkfForm>
    </template>

    <VaTdtBasemap 
      :type="'img_w'" 
      :spatial-reference="{
        wkid: 3857
      }"
      :anno="false"
    ></VaTdtBasemap>

    <VaSupmapZxyTileImage
      :url="formData.url"
      :transparent="formData.transparent"
      :format="formData.format"
      :opacity=".8"
    >
    </VaSupmapZxyTileImage>

    <VaTdtWebTileLayer
      :type="'cta_w'"
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtWebTileLayer>
  </VaSceneView>
</template>
