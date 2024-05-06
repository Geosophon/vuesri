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

/* 
xmax
: 
122.742924043633
xmin
: 
117.96922121524364
ymax
: 
30.869274740242954
ymin
: 
28.400118104869154
*/
const extent = new Extent({
  xmax: 122.742924043633,
  xmin: 117.96922121524364,
  ymax: 30.869274740242954,
  ymin: 28.400118104869154,
  

  spatialReference: {
    wkid: 4326,
  },
})


const url = '/test-api/layer/media/elements'
// const url = '/layer/media/elements'

const defaultOptions: __esri.MapViewProperties = {
  center: extent.center,
  scale: 614500,
}

const formdata = reactive({
  url: url,
  layerName: 'SSTD:D20240506-000005-P0',
  token: '63B0E46112174AF597857AF7E2D4196FETCI87AGBEU4RRCP',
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
        token: formdata.token
      }"
      :headers="{
        token: formdata.token
      }"
    ></VaMediaTileLayer>
  </VaMapView>
</template>