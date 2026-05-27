<script lang="ts">
import { defineComponent, provide } from 'vue'
import { useLayer } from '@vuesri-core/composables'
import type TileLayer from '@arcgis/core/layers/TileLayer'
import type MapImageLayer from '@arcgis/core/layers/MapImageLayer'

export default defineComponent({
  name: 'VaSublayersProvider',
  setup () {
    const layer = useLayer() as MapImageLayer | TileLayer 
    provide('vaSublayers', layer.sublayers)
    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
