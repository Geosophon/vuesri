<script lang="ts">
import { defineComponent } from 'vue'
import { VaWebTileLayer, __VaWebTileLayer } from '@vuesri-core/components/web-tile-layer'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
import { useView } from '@vuesri-core/composables'
import { lods, origin } from '@vuesri-core/shared/config/tile-info/4490'
export default defineComponent({
  inheritAttrs: false,
  components: {
    VaWebTileLayer,
    VaBasemapBaseLayers,
  },
  setup () {
    const view = useView()
    const baseLayer =  {
      spatialReference: {
        wkid: 4490,
      },
    }

    // console.log(baseLayer, baseLayer.tileInfo)
    const defaultOptions:__VaWebTileLayer.DefaultOptions = {
      title: 'zjLayer',
      urlTemplate: `https://ditu.zjzwfw.gov.cn:443/services/wmts/imgmap/gov_img_emerg/oss?token=d502c9fb9c63eb32784f839db2e867a5` + 
          `&service=WMTS&request=GetTile&version=1.0.0&layer=imgmap&style=default` +
          `&tileMatrixSet=esritilematirx&format=image%2Fjpgpng&height=256&width=256` + 
          `&tilecol={col}&tilerow={row}&tilematrix={level}`,
      tileInfo: {
        lods: lods.slice(1, 18),
        origin,
        spatialReference: baseLayer.spatialReference,
      },
      spatialReference: baseLayer.spatialReference,
    }
    return {
      defaultOptions,
    }
  },
})
</script>
<template>
  <VaWebTileLayer 
    :defaultOptions="defaultOptions" 
    :orphan="true" 
    v-bind="$attrs"

  >
    <VaBasemapBaseLayers />
  </VaWebTileLayer>
</template>