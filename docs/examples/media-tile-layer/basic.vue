<script lang="ts" setup>
// import { VaSceneView, __VaSceneView } from '@vuesri-core/components/scene-view'
import { Extent } from '@vuesri-core/arcgis'
import { VaMediaTileLayer, __VaMediaTileLayer } from '@vuesri-core/components/media-tile-layer'
import { VaMapView, VaTdtBasemap } from '@vuesri/core'
import { VkfForm, __VkfForm } from '@vunk/form'
import { nextTick, reactive, ref } from 'vue'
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


const url = '/test-api/layer/media'
// const url = '/layer/media/elements'

const defaultOptions: __esri.MapViewProperties = {
  center: extent.center,
  scale: 614500,
}
/* 
http://119.3.38.30:8090/zz-mapServer/proxy/mapServer/layer/media/elements?SRS=EPSG%3A4326&SERVICE=ZZTS&LAYER=SSTD%3AD20240507-000005-P0&SCALE=288571.873604331&BBOX=119.04220751219371%2C29.758497322177462%2C120.145097475994%2C30.375100604177753&HEIGHT=899&WIDTH=1608&layerId=SSTD%3AD20240507-000005-P0&token=F102B796A28844A7B2E82F0262A63B33F9WKFY6416Q8ZY2A
*/
const formdata = reactive({
  url: url,
  layerName: 'SSTD:D20240519-000006-P0',
  token: '565A1FCFA0B14290A9B685B6597B4EDBQXV1ETSCY8WIC9P8',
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

const layerLoad: __VaMediaTileLayer.OnLoad = async (e) => {
  const view = e.view as __esri.MapView
  await e.layer.when()
  const fullExtent = e.layer.capabilities.extent
  await view.when()
  view.goTo(fullExtent)
}

const currentZoom = ref(0)
const getRequestInfo:__VaMediaTileLayer.OnRequest = (e) => {
  currentZoom.value = e.zoom
}

const handleClick: __VaMediaTileLayer.OnClick = (e) => {
  console.log(e.result?.element.get('id'))
}

</script>
<template>
  <VaMapView 
    :default-options="defaultOptions"
  >
    <template #before>
      <p>
        <span>当前缩放级别: {{ currentZoom }}</span>
      </p>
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
      @load="layerLoad"
      @click="handleClick"
      @request="getRequestInfo"
    ></VaMediaTileLayer>
  </VaMapView>
</template>