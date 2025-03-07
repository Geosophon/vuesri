<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent } from 'vue'
import { VaBasemap } from '@vuesri-core/components/basemap'
import { VaTdtWebTileLayer } from '@vuesri-core/components/tdt-web-tile-layer'
import { VaBasemapBaseLayers } from '@vuesri-core/components/basemap-base-layers'
export default defineComponent({
  name: 'VaTdtBasemap',
  components: {
    VaBasemap,
    VaBasemapBaseLayers,
    VaTdtWebTileLayer,
  },
  props,
  emits,
  setup (props) {
    const annoType = computed(() => {
      const baseTypeInfo = props.type.split('_')
      const baseLayer = baseTypeInfo[0] as 'img' | 'vec' | 'ter'
      const typeSR = baseTypeInfo[1] as 'w' | 'c'
      const annoType = `c${baseLayer[0]}a_${typeSR}`
      return annoType as 'cia_c' | 'cva_c' | 'cta_c' | 'cia_w' | 'cva_w' | 'cta_w'
    })
    const thumbnailUrl = computed(() => {
      if (props.thumbnailUrl) {
        return props.thumbnailUrl
      }
      if (props.type.startsWith('vec')) {
        return 'http://lbs.tianditu.gov.cn/images/vec_c.png'
      }
      if (props.type.startsWith('img')) {
        return 'http://lbs.tianditu.gov.cn/images/img_c.png'
      }
      return ''
    })
    return {
      thumbnailUrl,
      annoType,
    }
  },
})
</script>
<template>
  <VaBasemap 
    :keep-alive="keepAlive"
    :orphan="orphan" 
    :thumbnail-url="thumbnailUrl" 
    @load="$emit('load', $event)"
  >
    <!-- layer -->
    <VaTdtWebTileLayer
      :default-options="webTileLayerOptions"
      :type="type"
      :orphan="true"
      :spatial-reference="spatialReference"
      :max-scale="maxScale"
      :min-scale="minScale"
      :token="token"
      :title="'tdt_web_tile_layer'"
      :base-url-template="baseUrlTemplate"
    >
      <VaBasemapBaseLayers 
        :keep-alive="keepAlive"
      />
    </VaTdtWebTileLayer>

    <!-- anno -->
    <VaTdtWebTileLayer
      v-if="anno"
      :type="annoType"
      :orphan="true"
      :spatial-reference="spatialReference"
      :max-scale="maxScale"
      :min-scale="minScale"
      :token="token"
      :default-options="webTileLayerOptions"
      :base-url-template="baseUrlTemplate"
      :title="'tdt_web_tile_layer_anno'"
    >
      <VaBasemapBaseLayers
        :keep-alive="keepAlive"
      />
    </VaTdtWebTileLayer>
    
    <slot></slot>
  </VaBasemap>
</template>
