<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, shallowRef, watch } from 'vue'
import { VaWebTileLayer, __VaWebTileLayer } from '@vuesri-core/components/web-tile-layer'
import { useView } from '@vuesri-core/composables'
import type TileLayer from '@arcgis/core/layers/TileLayer'
import type WebTileLayer from '@arcgis/core/layers/WebTileLayer'

export default defineComponent({
  name: 'VaSupmapZxyTileImage',
  components: {
    VaWebTileLayer,
  },
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const layerRef = shallowRef<WebTileLayer>()
    const baseLayer = view.map.basemap.baseLayers.getItemAt(0) as TileLayer

    const urlTemplate = computed(() => {
      const url = new URL(props.url)
      url.pathname += `.${props.format}`
      url.searchParams.set(
        'transparent',  
        props.transparent + '',
      )

      url.searchParams.set(
        'z',  
        '{level}',
      )
      url.searchParams.set(
        'x',  
        '{col}',
      )
      url.searchParams.set(
        'y',  
        '{row}',
      )
      
      return  decodeURIComponent(url.toString())
    })

    watch(urlTemplate, (value) => {
      layerRef.value?.set('urlTemplate', value)
      layerRef.value?.refresh()
    })

    const defaultOptions:__VaWebTileLayer.DefaultOptions = {
      urlTemplate: urlTemplate.value,
      tileInfo: props.tileInfo 
        || baseLayer?.tileInfo,
      spatialReference: props.spatialReference 
        || baseLayer?.spatialReference,
    }

    const layerLoad = (e: __VaWebTileLayer.LoadEvent) => {
      layerRef.value = e.layer
      emit('load', e)
    }

    return {
      defaultOptions,
      layerLoad,
    }
  },
})
</script>
<template>
  <VaWebTileLayer
    :default-options="defaultOptions"
    @load="layerLoad"
  >
    <slot></slot>
  </VaWebTileLayer>
</template>
