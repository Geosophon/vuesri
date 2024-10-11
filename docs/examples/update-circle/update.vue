<script lang="ts" setup>
import { useUpdateCircle } from '@vuesri-core/composables/sketch'
import { computed, PropType } from 'vue'


const props = defineProps({
  graphic: {
    type: Object as PropType<__esri.Graphic>,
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
