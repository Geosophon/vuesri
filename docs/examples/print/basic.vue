<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaPrint } from '@vuesri-core/components/print'
import { VaViewWhen } from '@vuesri-core/components/view-when'
import { VaWmtsLayer, __VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { esriConfig } from '@vuesri-core/arcgis'

const tdtServerTk = '236a6aa367cdbd728c6597e0c179f728'
const tdtPcTk = 'f0175927031c1e12cb804b0c3b8cce4d'
const printServiceUrl = 'https://utility.arcgisonline.com/arcgis/rest/services/Utilities/PrintingTools/GPServer/Export%20Web%20Map%20Task'

esriConfig.request.interceptors?.push({
  urls: [
    printServiceUrl,
  ],
  before (e) {
    const query = e.requestOptions.query
    const webmapJson = query['Web_Map_as_JSON'] as string
    if (webmapJson) {
      query['Web_Map_as_JSON'] = webmapJson.replaceAll(tdtPcTk, tdtServerTk)
    }
  },
})

</script>
<template>
  <VaMapView
    :default-options="{
      zoom: 7,
      center: [121.34822492731212, 28.95909791842632],
    }"
  >
    <VaTdtBasemap
      :type="'vec_w'"
      :token="tdtPcTk"
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>

    <VaViewWhen>
      <VaPrint
        :default-options="{
          printServiceUrl: printServiceUrl
        }"
      ></VaPrint>
    </VaViewWhen>
  </VaMapView>
</template>
