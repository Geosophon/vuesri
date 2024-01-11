<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaWmtsLayer, __VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { ref } from 'vue'
const baseWmtsUrl = 'http://192.168.110.10:36800/zzserver/gwc/service/wmts'


const layerName = 'D20231018-000009'
const workspace = 'dev'
const mapIf = ref(false)

// const layerName = 'D20230726-000002-L00200'
// const workspace = 'dev'

const wmtsLayerLoad: __VaWmtsLayer.OnLoad = (e) => {
  console.log('wmtsLayerLoad', e.layer)
}
</script>
<template>
  <VaMapView>
    <template #before>
      <p>
        <ElButton @click="mapIf = !mapIf">v-if</ElButton>
      </p>
    </template>
    <VaTdtBasemap></VaTdtBasemap>


    <VaWmtsLayer 
      v-if="mapIf"
      :url="baseWmtsUrl" 
      :title="'testLayer'"
      :service-mode="'KVP'"

      :active-layer="{
        id: `${workspace}:${layerName}`,
      }"
     

      
      @load="wmtsLayerLoad"
    >
    </VaWmtsLayer>
    
  </VaMapView>
</template>