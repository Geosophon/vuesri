<script lang="ts" setup>
import { reactive } from 'vue'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap, __VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaSupmapZxyTileImage } from '@vuesri-core/components/supmap-zxy-tile-image'
import { Point } from '@vuesri-core/arcgis';
import { VaTdtWebTileLayer } from '@vuesri-core/components/tdt-web-tile-layer'

const formData = reactive({
  type: 'img_w' as __VaTdtBasemap.Type,
  anno: false,
})

const viewOptions:__esri.SceneViewProperties = {
  center: new Point({
    // 	( 12130197.55 , 4759755.03 )
    x: 12130197.55,
    y: 4759755.03,
    spatialReference: {
      wkid: 3857
    }
  }),
  zoom: 16
}
</script>
<template>
  <VaSceneView :default-options="viewOptions">
    <VaTdtBasemap 
      :type="formData.type" 
      :anno="formData.anno" 
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>

    <VaSupmapZxyTileImage>
    </VaSupmapZxyTileImage>

    <!-- <VaTdtWebTileLayer
      :type="'cta_w'"
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtWebTileLayer> -->
  </VaSceneView>
</template>
