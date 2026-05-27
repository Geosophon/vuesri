<script lang="ts" setup>
import { useUpdateCircle } from '@vuesri-core/composables/sketch'
import { computed, PropType } from 'vue'
import type Graphic from "@arcgis/core/Graphic";

const props = defineProps({
  graphic: {
    type: Object as PropType<Graphic>,
    default: undefined,
  },
})
const graphicRef = computed(() => props.graphic)

const { start, complete } = useUpdateCircle(graphicRef)

</script>
<template>
  <ElButton @click="start">
    Start
  </ElButton>

  <ElButton @click="complete">
    Complate
  </ElButton>
</template>
