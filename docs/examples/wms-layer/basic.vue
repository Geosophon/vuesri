<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaWmsLayer } from '@vuesri-core/components/wms-layer'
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
    </VaWmsLayer>
  </VaSceneView>
</template>
