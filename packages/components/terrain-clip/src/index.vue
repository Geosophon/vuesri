<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VaLocalElevationLayer } from '@vuesri-core/components/local-elevation-layer'
import { VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import { VaSketch, __VaSketch } from '@vuesri-core/components/sketch'
import { Status } from './types'
import { useModelComputed, useReloaded } from '@vunk/core/composables'

export default defineComponent({
  name: 'VaTerrainClip',
  components: {
    VaLocalElevationLayer,
    VaGraphicsLayer,
    VaSketch,
  },
  props,
  emits,
  setup (props, { emit }) {

    const skethInit = useModelComputed<Status>({
      default: 'complete',
      key: 'status',
    }, props, emit)

    const reshow = useReloaded(() => skethInit.value)

    const sketchLoad = async (
      { sketch }: __VaSketch.LoadEvent, 
      type: Status,
    ) => {
      const layer = sketch.layer
      if (type === 'update') {
        sketch.update(layer.graphics.at(-1))
      }
      if (type === 'create') {
        sketch.create('polygon')
      }
    }
    const sketchComplete = async () => {
      if (skethInit.value === 'create') {
        skethInit.value = 'complete' 
      }
    }

    return {
      skethInit,
      reshow,
      sketchComplete,
      sketchLoad,
    }
  },
})
</script>
<template>
  <VaGraphicsLayer>
    <VaLocalElevationLayer>
      <VaSketch
        v-if="reshow && skethInit !== 'complete'"
        v-show="false"
        :model-value="modelValue"
        :orphan="true"
        :view-model-polygon-symbol="viewModelPolygonSymbol"
        @update:modelValue="$emit('update:modelValue', $event)"
        @load="(e) => sketchLoad(e, skethInit)"
        @complete="sketchComplete"
      ></VaSketch>

      <slot></slot>
    </VaLocalElevationLayer>
  </VaGraphicsLayer>
</template>
