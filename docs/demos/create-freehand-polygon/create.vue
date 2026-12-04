<script lang="ts" setup>
import { useCreateFreehandPolygon } from '@vuesri-core/composables/sketch'
import { computed, PropType } from 'vue'

const props = defineProps({
  layer: {
    type: Object as PropType<__esri.GraphicsLayer>,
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
