<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaMapImageLayer, __VaMapImageLayer } from '@vuesri-core/components/map-image-layer'
import { SimpleRenderer, SimpleMarkerSymbol } from '@vuesri-core/arcgis'
import { ref } from 'vue'
import { VaSublayer } from '@vuesri-core/components/sublayer'
import { VaPopupTemplate } from '@vuesri-core/components/popup-template'
import { VaSublayerOnClick } from '@vuesri-core/components/sublayer-on-click'
import type MapView from "@arcgis/core/views/MapView";

const layerLoad: __VaMapImageLayer.OnLoad = async (e) => {
  const view = e.view as MapView
  await e.layer.when()
  view.goTo(e.layer.fullExtent)
}

const renderer = new SimpleRenderer({
  symbol: new SimpleMarkerSymbol({
    color: 'red',
  }),
})

const definitionExpression = ref('1=1')


const onSublayerClick = (e) => {
  console.log('onSublayerClick', e)
}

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
      :sublayers="[]" 
      :url="'https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer'"
      @load="layerLoad"
    >

      <template #when>
        <VaSublayer :id="0" :renderer="renderer" :visible="true" :definitionExpression="definitionExpression">

          <VaSublayerOnClick
            @click="onSublayerClick"
          >

          </VaSublayerOnClick>

        </VaSublayer>
      </template>

    </VaMapImageLayer>
  </VaMapView>
</template>
