<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaWmsLayer } from '@vuesri-core/components/wms-layer'
import { ref } from 'vue'
import { VkRenderer } from '@vunk/core/components/renderer'
import { VkRendererTemplate } from '@vunk/core/components/renderer-template'

import { VaServerFeatureLayer } from '@vuesri/core'
import { NormalObject } from '@vunk/core'

const layerSouce = ref<NormalObject>({
  layerType: 'wms',
  url: 'https://ows.terrestris.de/osm/service',
  layerName: 'OSM-WMS',
})

const featureLayerSource = {
  layerType: 'feature',
  url: 'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0',
}

const layerChange = () => {
  layerSouce.value = featureLayerSource
}
</script>
<template>
<VaMapView :defaultOptions="{
  zoom: 2
}">
  <template #before>
    <p>
      <ElButton @click="layerChange">change</ElButton>
    </p>
  </template>

  <VaTdtBasemap 
    :type="'vec_w'"
    :anno="false" 
  
    :spatial-reference="{
      wkid: 3857
    }"
  ></VaTdtBasemap>

  <VkRenderer :source="layerSouce" :type-field="'layerType'">

    <VkRendererTemplate type="wms">
      <template #default="{ raw }">
        <VaWmsLayer
          :url="raw.url"
          :sublayers="[
            {
              name: raw.layerName,
            }
          ]"
        ></VaWmsLayer>
      </template>
    </VkRendererTemplate>

    <VkRendererTemplate
      type="feature"
    >
      <template #default="{ raw }">
        <VaServerFeatureLayer
          :url="raw.url"
        >

        </VaServerFeatureLayer>
      </template>
    </VkRendererTemplate>

  </VkRenderer>

</VaMapView>
</template>
