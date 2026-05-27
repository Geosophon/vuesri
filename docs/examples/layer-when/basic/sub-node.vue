<script lang="ts">
import { useLayer } from '@vuesri-core/shared/use'
import { defineComponent } from 'vue'
import type FeatureLayer from "@arcgis/core/layers/FeatureLayer";

export default defineComponent({
  setup () {
    const layer = useLayer() as FeatureLayer
    const spatialReference = layer.spatialReference
    console.log(spatialReference) // layer.when() 之后，可以获取到layer的坐标系信息
    return {
      spatialReference,
    }
  },
})
</script>

<template>
  <p>{{ spatialReference }}</p>
</template>