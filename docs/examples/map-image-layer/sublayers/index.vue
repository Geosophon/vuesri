<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaMapImageLayer, __VaMapImageLayer } from '@vuesri-core/components/map-image-layer'
import { SimpleRenderer, SimpleMarkerSymbol } from '@vuesri-core/arcgis'
import { ref } from 'vue'
import { VaSublayer, __VaSublayer } from '@vuesri-core/components/sublayer'
import { VaPopupTemplate } from '@vuesri-core/components/popup-template'
import { waiting } from '@vunk/core/shared/utils-promise'
import type MapView from "@arcgis/core/views/MapView";

/* 
  保持引用，
  VaMapImageLayer 图层不通过 sublayers 传递，
  而是通过 slot 传递 
 */
const sublayers = []

const sublayerLoad: __VaSublayer.OnLoad = async (e) => {
  const view = e.view as MapView
  console.log(e.sublayer, 'sublayer')
  // [TODO] sublayer.when() 触发时机好像并不是加载完成时？
  await waiting(() => !!e.sublayer?.fullExtent)
  view.goTo(e.sublayer.fullExtent)
}

const renderer = new SimpleRenderer({
  symbol: new SimpleMarkerSymbol({
    color: 'red',
  }),
})

const definitionExpression = ref('1=1')


</script>
<template>
  <VaMapView :defaultOptions="{
    zoom: 2
  }">
    <template #before>
      <p>
        <ElButton @click="definitionExpression = `1=1`">1 = 1</ElButton>
        <ElButton @click="definitionExpression = `1=0`">1 = 0</ElButton>
        <ElButton @click="definitionExpression = `st='MO'`">st = MO</ElButton>
      </p>
    </template>

    <VaTdtBasemap :type="'vec_w'" :anno="false" :spatial-reference="{
      wkid: 3857
    }"></VaTdtBasemap>

    <VaMapImageLayer 
      :sublayers="sublayers" 
      :url="'https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer'"
    
    >

      <template #when>
        <VaSublayer 
          :id="0" 
          :renderer="renderer" 
          :visible="true" 
          :definitionExpression="definitionExpression"
          @load="sublayerLoad"
        >

          <VaPopupTemplate>
            <template #default="{ attributes }">
              {{ attributes }}
            </template>
          </VaPopupTemplate>
        </VaSublayer>
      </template>

    </VaMapImageLayer>
  </VaMapView>
</template>
