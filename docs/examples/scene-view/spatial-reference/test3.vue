<script lang="ts" setup>
import { useView } from '@vuesri-core/composables'
import { __VaWmtsLayer, VaWmtsLayer } from '@vuesri-core/components/wmts-layer'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { __VaWebTileLayer, VaWebTileLayer } from '@vuesri-core/components/web-tile-layer'
import { Extent } from '@vuesri-core/arcgis'
import { fullExtent } from '@vuesri-core/shared/config/tile-info/4490v2'
import type { WebTileLayerProperties } from "@arcgis/core/layers/WebTileLayer";
import type WebTileLayer from "@arcgis/core/layers/WebTileLayer";
import type SceneView from "@arcgis/core/views/SceneView";

const view = useView() as SceneView
const map = view.map
const baseLayer = map.basemap.baseLayers.getItemAt(0) as WebTileLayer

// const url = 'http://10.255.134.70:8090/iserver/services/map-dwd_plan_cg_stbhhx/wmts100/dwd_plan_cg_stbhhx%40eeds/default/Custom_dwd_plan_cg_stbhhx@eeds/{level}/{row}/{col}.png'

const url = 'http://10.255.134.70:8090/iserver/services/map-dwd_plan_cg_stbhhx/wmts100?layer=dwd_plan_cg_stbhhx%40eeds&Service=WMTS&Request=GetTile&TileMatrixSet=GoogleMapsCompatible_dwd_plan_cg_stbhhx@eeds&Version=1.0.0&TileMatrix={z}&TileCol={col}&TileRow={row}&format=image/png'

// {level}/{row}/{col}


const defaultOptions: WebTileLayerProperties = {
  urlTemplate: url,
  tileInfo: baseLayer.tileInfo,
  spatialReference: baseLayer.spatialReference,
  fullExtent: new Extent({
    ...fullExtent,
    spatialReference: baseLayer.spatialReference,
  }),
}

const layerLoad = (e: __VaWebTileLayer.LoadEvent) => {
  console.log('layerLoad', e)


  const extent = new Extent({
    xmax: 107.869,
    xmin: 107.073,
    ymax: 39.80769999907194,
    ymin: 38.66969999907937,
    spatialReference: {
      wkid: 4326,
    },
  })
  
  view.extent = extent
}
</script>
<template>
  <VaWebTileLayer
    :default-options="defaultOptions"
    @load="layerLoad"
  ></VaWebTileLayer>
  <slot></slot>
</template>
