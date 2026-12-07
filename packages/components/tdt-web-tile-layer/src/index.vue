<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, nextTick, ref, watch } from 'vue'
import { VaWebTileLayer, __VaWebTileLayer, _VaWebTileLayerCtx } from '@vuesri-core/components/web-tile-layer'
import * as tileInfo4490 from '@vuesri-core/shared/config/tile-info/4490'
import * as tileInfo4490v2 from '@vuesri-core/shared/config/tile-info/4490v2'
import * as tileInfo3857 from '@vuesri-core/shared/config/tile-info/3857'
import { getDefaultTdtToken } from '@vuesri-core/shared/config/tdt'
import { Extent } from '@vuesri-core/arcgis'

const wkidToInfo = {
  1: {
    4326: tileInfo4490,
    4490: tileInfo4490,
    3857: tileInfo3857,
    102100: tileInfo3857,
    4549: tileInfo3857,
  },

  2: {
    4326: tileInfo4490v2,
    4490: tileInfo4490v2,
    3857: tileInfo3857,
    102100: tileInfo3857,
    4549: tileInfo3857, 
  },
}




export default defineComponent({
  name: 'VaTdtWebTileLayer',
  components: {
    VaWebTileLayer,
  },
  props,
  emits,
  setup (props, { emit }) {
    const subDomains = ['t0', 't1', 't2', 't3', 't4', 't5', 't6', 't7']
    const urlParams = computed(() => {
      const baseTypeInfo = props.type.split('_')
      const baseLayer = baseTypeInfo[0]
      const typeSR = baseTypeInfo[1]
      return {
        baseLayer,
        typeSR,
      }
    })
    const defaultOptions = computed<__VaWebTileLayer.DefaultOptions>(() => {
      const wkid = props.spatialReference.wkid as keyof typeof wkidToInfo
 
      if (!wkid) new Error('不支持未知的wkid')

      const info = wkidToInfo[props.tileInfoVersion][wkid]

      const tileInfo: __esri.TileInfoProperties = {
        origin: info.origin,
        spatialReference: props.spatialReference,
        size: info.tileInfo.size,
      }
      tileInfo.lods = info.lods.slice(1, 19)

      const data = {
        subDomains,
        urlTemplate: props.baseUrlTemplate  
          + `/${props.type}/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0`
          + `&LAYER=${urlParams.value.baseLayer}&STYLE=default`
          + `&TILEMATRIXSET=${urlParams.value.typeSR}&FORMAT=tiles&TILEMATRIX={level}&TILEROW={row}&TILECOL={col}`
          + `&tk=${props.token || getDefaultTdtToken()}`,
        tileInfo,
        spatialReference: props.spatialReference,
        ...props.defaultOptions,
      } as __VaWebTileLayer.DefaultOptions

      console.log('defaultOptions', data)

      if (info.fullExtent) {
        data.fullExtent = new Extent({
          ...info.fullExtent,
          spatialReference: props.spatialReference,
        })
      }
      return  data
    })

    const coreProps = _VaWebTileLayerCtx.createBindProps(props, ['defaultOptions'])
    const coreEmits = _VaWebTileLayerCtx.createOnEmits(emit)

    /* reload */
    const ready = ref(true)
    watch(() => props.type, async () => {
      ready.value = false
      await nextTick()
      ready.value = true
    })
    /* reload end */
    return {
      defaultOptions,
      coreProps,
      coreEmits,
      ready,
    }
  },
})
</script>
<template>
  <VaWebTileLayer 
    v-if="ready"
    :default-options="defaultOptions"
    v-bind="coreProps"
    v-on="coreEmits"
  >
    <slot></slot>
  </VaWebTileLayer>
</template>
