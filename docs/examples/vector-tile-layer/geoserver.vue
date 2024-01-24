<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaVectorTileLayer } from '@vuesri-core/components/vector-tile-layer'
import { VaTdtBasemap } from '@vuesri/core'
import { Style } from 'mapbox-gl'

const baseUrl = 'http://192.168.110.252:9000/geoserver/gwc/service/wmts'

const params = {
  REQUEST: 'GetTile',
  SERVICE: 'WMTS',
  VERSION: '1.0.0',
  FORMAT: 'application/vnd.mapbox-vector-tile',
  LAYER: 'cite:V20240121-000001-P3',
  STYLE: '',
  TILEMATRIXSET: 'EPSG:4326',
  TILEMATRIX: 'EPSG:4326:{z}',
  TILEROW: '{y}',
  TILECOL: '{x}',
} as Record<string, string> 

const url = baseUrl + '?' + Object.keys(params).map(key => key + '=' + params[key]).join('&')

const style = {

  version: 8,

  sources: {
    esri: {
      type: 'vector',
      // url: baseUrl,
      // tiles: [url],
    
      // tiles: [

      //   url,
      // ],
    },
    
  },
  layers: [
    {
      id: 'V20240121-000001-P3',
      type: 'fill',
      source: 'esri',
      
    },
  ],

} satisfies Style

</script>
<template>
  <VaSceneView>
    <VaTdtBasemap
      :spatial-reference="{
        wkid: 4326
      }"
      :type="'img_c'"
    ></VaTdtBasemap>
    <VaVectorTileLayer
      :default-options="{
        style
      }"
    ></VaVectorTileLayer>
  </VaSceneView>
</template>
