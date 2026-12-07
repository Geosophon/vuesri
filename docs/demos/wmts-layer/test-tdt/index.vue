<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaWmtsLayer, __VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { levelToScale } from '@vuesri-core/shared/config/tile-info/3857'
import { demoEnv } from '#e/shared/demo-env'

const url = 'https://t0.tianditu.gov.cn/img_w/wmts'

const overwriteCapabilities: __VaWmtsLayer.OverwriteCapabilities = {
  replaceTileMatrixSets: [
    { find: 'w', replacement: 'PM' },
  ],

}
</script>
<template>
  <VaSceneView
    :default-options="{
      viewingMode: 'global',
      spatialReference: {
        wkid: 3857
      }
    }"
  >
    <VaBasemap>
      <VaWmtsLayer 
        :url="url" 
        :orphan="true"
        :service-mode="'KVP'"
        :custom-parameters="{
          tk: demoEnv.tdtTk,
        }"
        :active-layer="{
          id: 'img',
          tileMatrixSetId: 'w'
        }"
        :overwrite-capabilities="overwriteCapabilities"
      >
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaWmtsLayer>

      <!-- <VaWmtsLayer 
        :url="'https://wxs.ign.fr/choisirgeoportail/geoportail/wmts'" 
        :orphan="true"
        :service-mode="'KVP'"
        :active-layer="{
          id: 'ORTHOIMAGERY.ORTHOPHOTOS',
          tileMatrixSetId: 'PM',
          styleId: 'normal',
        }"
      >
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaWmtsLayer> -->
    </VaBasemap>
  </VaSceneView>
</template>