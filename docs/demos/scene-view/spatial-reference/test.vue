<script lang="ts" setup>
import { useView } from '@vuesri-core/composables'
import { __VaWmtsLayer, VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { VaWebTileLayer } from '@vuesri-core/components/web-tile-layer'
import { demoEnv } from '#e/shared/demo-env'
const view = useView() as __esri.SceneView
const map = view.map
const baseLayer = map.basemap.baseLayers.getItemAt(0) as __esri.WebTileLayer
console.log(baseLayer, 'baseLayer----------')

const url = `${demoEnv.iserver}/iserver/services/map-dwd_plan_cg_stbhhx/wmts100/dwd_plan_cg_stbhhx%40eeds/default/Custom_dwd_plan_cg_stbhhx@eeds/{level}/{row}/{col}.png`

const layerLoad = (e: __VaWmtsLayer.LoadEvent) => {
  console.log('layerLoad', e)

  e.layer.when().then(() => {
    view.goTo(e.layer.activeLayer.fullExtent)

    console.log(e.layer.activeLayer.fullExtent)
  })
}
</script>
<template>
  <VaBasemap>
    <VaWmtsLayer
      :url="url"
      :orphan="true"
      @load="layerLoad"
    >
      <VaBasemapBaseLayers />
    </VaWmtsLayer>
  </VaBasemap>

  <!-- <VaWmtsLayer
    :url="url"
    :orphan="true"
    @load="layerLoad"
  ></VaWmtsLayer> -->
  <slot></slot>
</template>
