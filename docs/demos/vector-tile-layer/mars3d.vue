<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaVectorTileLayer } from '@vuesri-core/components/vector-tile-layer'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'

const url = 'https://api.maptiler.com/maps/basic/style.json'


</script>
<template>
  <VaSceneView>
    <VaTdtBasemap
      :spatial-reference="{
        wkid: 3857
      }"
      :type="'img_w'"
    ></VaTdtBasemap>

    <VaVectorTileLayer
      :url="url"
      :custom-parameters="{
        key: 'F3BaobpbUFXhXS2bgLD9'
      }"
    >
    </VaVectorTileLayer>
  </VaSceneView>
</template>
