<script lang="ts" setup>
import { useSublayers } from '@vuesri-core/composables'

const sublayers = useSublayers()
const layerTitles = sublayers.map(item => item.title).join(' | ')

</script>
<template>
  <p>{{ layerTitles }}</p>
</template>
