<script lang="ts" setup>
import { useSceneView } from '@vuesri-core/composables'
import type Color from "@arcgis/core/Color";

const view = useSceneView()
const map = view.map
map.ground.navigationConstraint = {
  type: 'none',
}
map.ground.opacity = 0.1

map.ground.surfaceColor = '#CFC7BC' as unknown as Color


</script>
<template>
  <slot></slot>
</template>
