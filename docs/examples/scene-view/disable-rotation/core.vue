<script lang="ts" setup>
import { useSceneView } from '@vuesri-core/composables'
const sceneView = useSceneView()

/* disable rotation on sceneView */
sceneView.on('drag', (event) => {
  event.button === 2 && event.stopPropagation()
})
</script>
<template>
  <slot></slot>
</template>
