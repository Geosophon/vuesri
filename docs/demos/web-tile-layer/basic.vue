<script lang="ts" setup>
import { VaWebTileLayer, __VaWebTileLayer } from '@vuesri-core/components/web-tile-layer'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { demoEnv } from '#e/shared/demo-env'


const type = 'img_w' as 'img_c'|'vec_c'|'ter_c'|'img_w'|'vec_w'|'ter_w'

const baseTypeInfo = type.split('_')
const baseLayer = baseTypeInfo[0] as 'img'|'vec'|'ter'
const typeSR = baseTypeInfo[1] as 'w'|'c'

const subDomains = ['t0', 't1', 't2', 't3', 't4', 't5', 't6', 't7']
const defaultOptions: __VaWebTileLayer.DefaultOptions = {
  subDomains,
  urlTemplate: `https://{subDomain}.tianditu.gov.cn`
    + `/${type}/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0`
    + `&LAYER=${baseLayer}&STYLE=default`
    + `&TILEMATRIXSET=${typeSR}&FORMAT=tiles&TILEMATRIX={level}&TILEROW={row}&TILECOL={col}`
    + `&tk=${demoEnv.tdtTk}`,
}

</script>
<template>
<VaSceneView>
  <VaBasemap>
    <VaWebTileLayer :default-options="defaultOptions" :orphan="true">
      <VaBasemapBaseLayers />
    </VaWebTileLayer>
  </VaBasemap>
</VaSceneView>
</template>
