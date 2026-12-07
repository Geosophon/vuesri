<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaVectorTileLayer } from '@vuesri-core/components/vector-tile-layer'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { VaSceneLayer, __VaSceneLayer } from '@vuesri-core/components/scene-layer'
import { SceneView } from '@vuesri-core/arcgis'
import { VaAreaMeasurement3d } from '@vuesri-core/components/area-measurement-3d'
import { demoEnv } from '#e/shared/demo-env'


const url = `https://api.maptiler.com/maps/basic/style.json?key=${demoEnv.maptilerKey}`

const layerLoad: __VaSceneLayer.OnLoad = async (e) => {
  const view = e.view as SceneView
  await e.layer.when()
  view.goTo(
    e.layer.fullExtent,
    {
      duration: 2000,
    },
  )
}


</script>
<template>
  <VaSceneView>
    <VaBasemap>
      <VaVectorTileLayer
        :orphan="true"
        :default-options="{
          url: url,
          customParameters: {
            key: demoEnv.maptilerKey
          }
        }"
      > 
        <VaBasemapBaseLayers></VaBasemapBaseLayers>
      </VaVectorTileLayer>
    </VaBasemap>

    <VaSceneLayer
      :url="'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/ArcGIS/rest/services/SF_BLDG_WSL1/SceneServer'"
      @load="layerLoad"
    >
    </VaSceneLayer>
    <VaAreaMeasurement3d
      :position="'top-right'"
    >
    </VaAreaMeasurement3d>
  </VaSceneView>
</template>
