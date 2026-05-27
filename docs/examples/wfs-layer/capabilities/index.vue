<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import RestWfsLayer from './rest-wfs-layer.vue'
import { VaPopupTemplate } from '@vuesri-core/components/popup-template'
import { __VaWfsLayer } from '@vuesri-core/components/wfs-layer'
import { wfsUtils } from '@vuesri-core/arcgis'
import { Ref, UnwrapRef, reactive, ref, shallowReactive, shallowRef } from 'vue'
import { VkfForm, __VkfForm } from '@vunk/form'
import { Media, setData } from '@vunk/core'
import type { WFSCapabilities } from "@arcgis/core/layers/ogc/wfsUtils";
import type MapView from "@arcgis/core/views/MapView";

const owsUrl = 'http://192.168.110.250:8080/geoserver/pub/ows'


const layerLoad: __VaWfsLayer.OnLoad = async (e) => {
  const view = e.view as MapView
  await e.layer.when()
  view.goTo(e.layer.fullExtent)
}

const layerNameOptions = ref<Media[]>([])
const formItems = ref<__VkfForm.FormItem[]>([
  {
    templateType: 'VkfSelect',
    prop: 'name',
    filterable: true,
    options: layerNameOptions as unknown as Media[],
  },
])


const capabilitiesState = shallowReactive({
  data: undefined as WFSCapabilities | undefined ,
  name: '',
}) 

rCapabilities()

function rCapabilities () {
  wfsUtils.getCapabilities(owsUrl)
    .then((res) => {
      capabilitiesState.data = res
      layerNameOptions.value = res.featureTypes.map(item => {
        return {
          label: item.name,
          value: item.name,
        }
      })

    })
}


</script>
<template>
<VaMapView :defaultOptions="{
  zoom: 2
}">
  <template #before>
    <VkfForm 
      :formItems="formItems"
      :data="capabilitiesState"
      @setData="setData(capabilitiesState, $event)"
    ></VkfForm>
  </template>

  <VaTdtBasemap 
    :type="'vec_w'"
    :anno="false" 
  
    :spatial-reference="{
      wkid: 3857
    }"
  ></VaTdtBasemap>

  <RestWfsLayer
    :capabilities="capabilitiesState.data"
    :name="capabilitiesState.name"
    @load="layerLoad"
  >
    <VaPopupTemplate>
      <template #default="{
        attributes
      }">
        {{  attributes  }}
      </template>
    </VaPopupTemplate>
  </RestWfsLayer>



</VaMapView>
</template>
