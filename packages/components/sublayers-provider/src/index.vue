<script lang="ts">
import { defineComponent, provide } from 'vue'
import { useLayer } from '@vuesri-core/composables'
export default defineComponent({
  name: 'VaSublayersProvider',
  setup () {
    const layer = useLayer() as __esri.MapImageLayer | __esri.TileLayer 
    provide('vaSublayers', layer.sublayers)
    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
