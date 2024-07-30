<script lang="ts" setup>
import { useCreateCircle } from '@vuesri-core/composables/sketch'
import { computed, PropType } from 'vue'

const props = defineProps({
  layer: {
    type: Object as PropType<__esri.GraphicsLayer>,
    default: undefined,
  },
})

const layerRef = computed(() => props.layer)
const { start, complete } = useCreateCircle(layerRef)

</script>
<template>
  <ElButton @click="start">
    Start
  </ElButton>

  <ElButton @click="complete">
    Complete
  </ElButton>
</template>
