<script lang="ts" setup>
// import { VaSceneView, __VaSceneView } from '@vuesri-core/components/scene-view'
import { Extent } from '@vuesri-core/arcgis'
import { VaMediaTileLayer, __VaMediaTileLayer } from '@vuesri-core/components/media-tile-layer'
import { VaMapView, VaTdtBasemap } from '@vuesri/core'
import { VkfForm, __VkfForm } from '@vunk/form'
import { nextTick, reactive, ref } from 'vue'
import { setData } from '@vunk/core'
import { useUpdating } from '@vunk/core/composables'
import type MapView from "@arcgis/core/views/MapView";
import type { MapViewProperties } from "@arcgis/core/views/MapView";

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


const url = 'http://t1.zjsophon.com:10000/zz/zz-mapServer/proxy/mapServer/layer/media'
// const url = '/layer/media/elements'

const defaultOptions: MapViewProperties = {
  center: extent.center,
  scale: 614500,
}
/* 
http://192.168.110.252:10081/zz-mapServer/proxy/mapServer/layer/media/elements?SRS=EPSG%3A4326&SERVICE=ZZTS&LAYER=SSTD%3AD20240606-000026-P0&SCALE=288895.27714438934&BBOX=109.78096218509081%2C39.10262833195428%2C110.85762234134081%2C39.719922643477716&HEIGHT=899&WIDTH=1568&layerId=SSTD%3AD20240606-000026-P0&token=135314C27E52464FA3BF735694585238IJFZ9YSIMIB0V0QL
*/
const formdata = reactive({
  url: url,
  // 'http://192.168.110.252:10081/zz-mapServer/proxy/mapServer/layer/media',
  layerName: 'SSTD:D20240822-000259-P0',
  token: 'ce6373e184cf2df93f486e03a8189cb7',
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
  const view = e.view as MapView
  await e.layer.when()
  const fullExtent = e.layer.capabilities.extent
  console.log(fullExtent)
  await view.when()
  if (fullExtent)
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
        @set-data="setData(formdata, $event)"
      >
      </VkfForm>
    </template>

    <!-- <VaTdtBasemap
      type="vec_c"
      :spatial-reference="{
        wkid: 4490
      }"
    ></VaTdtBasemap> -->
    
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
      :show-geo-slot="true"
      @load="layerLoad"
      @click="handleClick"
      @request="getRequestInfo"
    ></VaMediaTileLayer>
  </VaMapView>
</template>