<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, shallowRef, watch } from 'vue'
import { __VaVectorTileLayer, VaVectorTileLayer } from '@vuesri-core/components/vector-tile-layer'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import type { Style, AnyLayer } from 'mapbox-gl'
import { useReloaded } from '@vunk/core/composables'
import { rCapabilities } from './api'
import { MvtInfo, SkzzVectorTileLayer } from './types'
import OnClick from './on-click.vue'

export default defineComponent({
  name: 'VaSkzzVectorTileLayer',
  components: {
    VaVectorTileLayer,
    OnClick,
  },
  props,
  emits,
  setup (props, { emit }) {
    const layerProps = _VaLayerCtx.createBindProps(props, [])
    const layerSource = shallowRef({} as AnyLayer)
    
    const style = computed(() => {
      const data = {
        layers: [],
        version: 8,
        sources: {},
        
      } as Style
      if (layerSource.value.id) {
        data.layers = [{
          ...layerSource.value,
          paint: props.paint,
        } as AnyLayer]
        const source = (
          layerSource
            .value as { source: string }
        ).source

        if (source) { 
          data.sources[source] = {
            type: 'vector',
            tiles: new Array(10).fill(0).map((_, index) => {
              return `${
                props.url
              }/mvt?LAYER=${
                layerSource.value.id
              }&SRS=${
                props.spatialReference.wkid || 3857
              }&SERVICE=mvt&x={x}&y={y}&z={z}&token=${
                props.token
              }`.replace('t1', `t${index + 1}`)
            }),
          }
        }
      }
      return data
    })


    watch(
      () => props.layerName, 
      readCapabilities, 
      { immediate: true },
    )


    const mvtInfo = shallowRef<MvtInfo>()
    async function readCapabilities () {
      return rCapabilities(props.url + '/mvtInfo', {
        LAYER: props.layerName,
        token: props.token,
      }).then((res) => {
        layerSource.value = {
          id: res.id,
          source: res.source,
          'source-layer': res['source-layer'],
          type: res.type,
        } as AnyLayer

        mvtInfo.value = res

      })
    }

    const ready = useReloaded(() => {
      const id = layerSource.value.id
      const paint = { ...props.paint }
      ;(function () {
        return [id, paint]
      })

    })

    const layerLoad:__VaVectorTileLayer.OnLoad = async (e) => {
      const layer = e.layer as SkzzVectorTileLayer
      if (mvtInfo.value) {
        layer.capabilitiesResponse = mvtInfo.value
      }
      emit('load', {
        view: e.view,
        layer,
      })
    }


    return {
      layerProps,
      style,
      layerSource,
      ready,
      layerLoad,
    }
  },
})
</script>
<template>
  <VaVectorTileLayer
    v-if="ready && layerSource.id"
    :style="style"
    @load="layerLoad"
  >
    <OnClick
      v-if="queryable"
      :base-url="url"
      :token="token"
      :layer-name="layerName"
      @click="$emit('click', $event)"
    ></OnClick>
    <slot></slot>
  </VaVectorTileLayer>
</template>
