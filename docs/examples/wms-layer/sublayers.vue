<script lang="ts" setup>
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaWmsLayer, __VaWmsLayer } from '@vuesri-core/components/wms-layer'
import { VaMapView } from '@vuesri/core'
import type SceneView from "@arcgis/core/views/SceneView";

/* 

  http://192.168.110.10:36800/zzserver/dev/ows?width=1220&height=802&bbox=29.43383154763238%2C121.84687727120863%2C29.502590701159107%2C121.95147348979043&crs=EPSG%3A4326&format=image%2Fpng&request=GetMap&service=WMS&styles=&transparent=TRUE&version=1.3.0&layers=dev%3AD20231013-000012-L00004&_ts=1697508280483
*/

const layerName = 'D20231013-000012-L00004'
const workspace = 'dev'
const url = 'http://192.168.110.10:36800/zzserver/dev/ows'


const layerLoad: __VaWmsLayer.OnLoad = async (e) => {
  const view = e.view as SceneView
  await e.layer.when()
  console.log(e.layer)
  console.log(
    'e.layer.sublayers.getItemAt(0).fullExtent',
    e.layer.sublayers.getItemAt(0).fullExtent,
  )

  view.goTo(e.layer.sublayers.getItemAt(0).fullExtent)
}
</script>
<template>
  <VaMapView>
    <VaTdtBasemap 
      :type="'vec_c'"
      :anno="false" 
    ></VaTdtBasemap>

    <VaWmsLayer
      :url="url"
      :sublayers="[
        {
          name: `${workspace}:${layerName}`,
        }
      ]"
      @load="layerLoad"
    >
    </VaWmsLayer>
  </VaMapView>
</template>
