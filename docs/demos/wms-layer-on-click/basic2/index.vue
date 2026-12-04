<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaWmsLayer } from '@vuesri-core/components/wms-layer'
import { VaWmsLayerOnClick, __VaWmsLayerOnClick } from '@vuesri-core/components/wms-layer-on-click'


/* layer click */
const layerClick:__VaWmsLayerOnClick.OnClick = (e) => {
  console.log('layerClick', e.requestResponse?.data)
}


</script>
<template>
  <VaSceneView>
    <VaTdtBasemap 
      :type="'vec_w'"
      :anno="false" 
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>

    <VaWmsLayer
      url="https://ows.terrestris.de/osm/service"
      :sublayers="[
        {
          name: 'OSM-WMS',
          visible: true,
          queryable: true,
          popupEnabled: true,
        }
      ]"
    >
      <VaWmsLayerOnClick
        :create-query-parameters="() => ({
          'cx': 'test'
        })"
        @click="layerClick"
      ></VaWmsLayerOnClick>
    </VaWmsLayer>
  </VaSceneView>
</template>