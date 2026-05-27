
<script lang="ts" setup>
import { VaGeojsonLayer, __VaGeojsonLayer } from '@vuesri-core/components/geojson-layer'
// import { VaMapView } from '@vuesri-core/components/map-view'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { SimpleMarkerSymbol, SimpleRenderer, PointSymbol3D } from '@vuesri-core/arcgis'
import { ObjectSymbol3DLayer } from '@arcgis/core/symbols'
import type { FieldProperties } from "@arcgis/core/layers/support/Field";
import type SceneView from "@arcgis/core/views/SceneView";

const base = import.meta.env.VITE_BASE_URL
const url = base + '/data/geojson/point1w.json'
const sourceUrl = 'https://static.arcgis.com/arcgis/styleItems/RealisticTrees/gltf_basisu/resource/BulbophyllumPhalaenopsis.glb'

const renderer1 = new SimpleRenderer({
  symbol: new SimpleMarkerSymbol({
    style: 'circle',
    color: 'red',
    size: 10,
  }),
})

const renderer =  new SimpleRenderer({
  symbol: new PointSymbol3D({
    symbolLayers: [
      new ObjectSymbol3DLayer({
        width: 100,
        resource: {
          href: sourceUrl,
        },
      }),
    ],
  }),
})



const layerClick:__VaGeojsonLayer.OnClick = ({ result }) => {
  console.log(result)
}
const layerLoad:__VaGeojsonLayer.OnLoad = async (e) => {
  const view = e.view as SceneView
  await e.layer.when()
  view.goTo(e.layer.fullExtent)
}

const fields: FieldProperties[] = [
  {
    name: 'index',
    alias: 'index',
    type: 'oid',
  },
]

</script>
<template>
  <VaSceneView
    :default-options="{
      center: [117.22444047162153, 31.847289592877413],
      zoom: 9
    }"
  >
    <VaTdtBasemap
      :type="'vec_w'"
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>
    <VaGeojsonLayer
      :cursor="'pointer'"
      :geometry-type="'point'"
      :url="url"
      :default-options="{
        fields,
        outFields: ['*'], 
      }"
      :renderer="renderer"
      @click="layerClick"
      @load="layerLoad"
    >
    </VaGeojsonLayer>
  </VaSceneView>
</template>
