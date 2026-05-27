<script lang="ts" setup>
import { useCreateFreehandPolygon } from '@vuesri-core/composables/sketch'
import { computed, PropType } from 'vue'
import type GraphicsLayer from "@arcgis/core/layers/GraphicsLayer";

const props = defineProps({
  layer: {
    type: Object as PropType<GraphicsLayer>,
    default: undefined,
  },
})

const layerRef = computed(() => props.layer)
const { start, complete } = useCreateFreehandPolygon(layerRef, {})

</script>
<template>
  <ElButton @click="start">
    Start
  </ElButton>

  <ElButton @click="complete">
    Complete
  </ElButton>
</template>
