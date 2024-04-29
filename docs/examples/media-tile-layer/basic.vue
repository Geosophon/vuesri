<script lang="ts" setup>
// import { VaSceneView, __VaSceneView } from '@vuesri-core/components/scene-view'
import { Extent } from '@vuesri-core/arcgis'
import { VaMediaTileLayer } from '@vuesri-core/components/media-tile-layer'
import { VaMapView, VaTdtBasemap } from '@vuesri/core'
import { VkfForm, __VkfForm } from '@vunk/form'
import { nextTick, reactive } from 'vue'
import { setData } from '@vunk/core'
import { useUpdating } from '@vunk/core/composables'


const updating = useUpdating(nextTick)

const extent = new Extent({
  xmin: 120.86486802,
  ymin: 30.77097798,
  xmax: 121.0061519,
  ymax: 30.93426796,
  spatialReference: {
    wkid: 4326,
  },
})


// const url = '/test-api/layer/media/elements'
const url = 'http://192.168.110.222:33334/lzz/proxy/mapServer/layer/media/elements'

const defaultOptions: __esri.MapViewProperties = {
  center: extent.center,
  scale: 4500,
}

const formdata = reactive({
  url: url,
  layerName: 'SSTD:D20240428-000001-P0',
  token: 'FE259D2F8431483D9E6F88A7E2A5DC5AA4T2RPST4FK7AW7L',
})

const formItems: __VkfForm.FormItem[] = [
  {
    templateType: 'VkfInput',
    prop: 'url',
    label: 'url',
  },
  {
    templateType: 'VkfInput',
    prop: 'layerName',
    label: 'layerName',
  },
  {
    templateType: 'VkfInput',
    prop: 'token',
    label: 'token',
  },

  {
    templateType: 'VkfButton',
    buttonLabel: '更新',
    type: 'primary',
    onClick: () => {
      updating.value = true
    },
  },
]

</script>
<template>
  <VaMapView 
    :default-options="defaultOptions"
  >
    <template #before>
      <VkfForm
        :label-width="100"
        :form-items="formItems"
        :data="formdata"
        @setData="setData(formdata, $event)"
      >
      </VkfForm>
    </template>

    <VaTdtBasemap
      type="vec_c"
      :spatial-reference="{
        wkid: 4490
      }"
    ></VaTdtBasemap>
    <VaMediaTileLayer
      v-if="!updating"
      :url="formdata.url"
      :layer-name="formdata.layerName"
      :custom-parameters="{
        layerId: formdata.layerName,
      }"
      :headers="{
        token: formdata.token
      }"
    ></VaMediaTileLayer>
  </VaMapView>
</template>