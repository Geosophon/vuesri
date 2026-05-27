<script lang="ts" setup>
import { VaGeojsonLayer, __VaGeojsonLayer } from '@vuesri-core/components/geojson-layer'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaPopupTemplate } from '@vuesri-core/components/popup-template'
import { VkfForm, __VkfForm } from '@vunk/form'
import { ref } from 'vue'
import { setData } from '@vunk/core'
import type MapView from "@arcgis/core/views/MapView";

const url = import.meta.env.VITE_BASE_URL + '/data/cell.json'

const formData = ref({
  offset: 0.5,
  expend: 4,
})

const formItems: __VkfForm.FormItem[] = [
  {
    templateType: 'VkfSlider',
    label: '偏移量',
    prop: 'offset',
    max: 1,
    min: 0,
    step: 0.1,
  },

  {
    templateType: 'VkfSlider',
    prop: 'expend',
    label: '扩展量',
    max: 5,
    min: 0,
    step: 0.1,
  },
]


const layerLoad:__VaGeojsonLayer.OnLoad = async (e) => {
  const view = e.view as MapView
  await e.layer.when()
  console.log(e.layer)

  view.goTo(e.layer.fullExtent)
}
const layerClick:__VaGeojsonLayer.OnClick = ({ result, view }) => {
  console.log(result)
  if (!result) return

  let extent = result.graphic.geometry.extent.clone()
  if (formData.value.expend) {
    extent.expand(formData.value.expend)
  }
  if (formData.value.offset) {
    const yOffset = extent.height * formData.value.offset

    extent.set('ymax', extent.ymax + yOffset)
    extent.set('ymin', extent.ymin + yOffset)
  }



  view.goTo(extent)
  
}

</script>
<template>
  <VaMapView>
    <template #before>
      <VkfForm
        :form-items="formItems"
        :data="formData"
        @set-data="setData(formData, $event)"
      >
      </VkfForm>
    </template>

    <VaTdtBasemap></VaTdtBasemap>

    <VaGeojsonLayer
      :cursor="'pointer'"
      :geometry-type="'polygon'"
      :url="url"
      @click="layerClick"
      @load="layerLoad"
    >
      <VaPopupTemplate>
        <template #default="{attributes}">
          <div class="goto-offset-popup">
            {{ attributes }}
          </div>
        </template>
      </VaPopupTemplate>
    </VaGeojsonLayer>
  </VaMapView>
</template>
<style>
.goto-offset-popup{
  height: 200px;
}
</style>