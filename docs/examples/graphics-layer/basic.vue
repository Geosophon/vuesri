<script lang="ts" setup>
import { VaGraphicsLayer, __VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { Polygon, Graphic, SimpleFillSymbol } from '@vuesri-core/arcgis'
import type MapView from "@arcgis/core/views/MapView";

const graphics = [
  new Graphic({
    geometry: new Polygon({
      rings: [
        [
          [120, 30],
          [121, 30],
          [121, 31],
          [120, 30],
        ],
      ],
    }),
    symbol: new SimpleFillSymbol({
      color: 'red',
    }),
  }),
]
const layerload:__VaGraphicsLayer.OnLoad = async (e) => {
  const view = e.view as MapView
  await view.when()
  await e.layer.when()
  view.goTo(e.layer.graphics)
}
</script>
<template>
<VaMapView>
  <VaTdtBasemap></VaTdtBasemap>
  <VaGraphicsLayer 
    :graphics="graphics" 
    @load="layerload"
  ></VaGraphicsLayer>

</VaMapView>
</template>
