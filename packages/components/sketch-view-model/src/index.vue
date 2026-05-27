<script lang="ts">
import { useView } from '@vuesri-core/composables'
import { props, emits } from './ctx'
import { defineComponent, inject, onUnmounted, provide, watchEffect } from 'vue'
import { SketchViewModel } from '@vuesri-core/arcgis'
import type GraphicsLayer from '@arcgis/core/layers/GraphicsLayer'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'

export default defineComponent({
  name: 'VaSketchViewModel',
  props,
  emits,
  setup (props, { emit }) {

    const layer = inject('vaGraphicsLayer', props.layer) as GraphicsLayer
    const view = useView() as MapView | SceneView


    const sketchViewModel = new SketchViewModel({
      view: view,
      layer: layer,

    })
    watchEffect(() => {
      if (props.layer){
        sketchViewModel.layer = props.layer

        emit('update:modelValue', [...sketchViewModel.layer.graphics])
      }
    
    })

    provide('vaSketchViewModel', sketchViewModel)

    emit('load', {
      view,
      layer,
      sketchViewModel,
    })


    /* create */
    const createHandle = sketchViewModel.on('create', (e) => {
      const layer = sketchViewModel.layer as GraphicsLayer
      if (e.state === 'start') {

        if (!props.multiple) { // 仅绘制单面
          layer.removeAll()
        }

      } else if (e.state === 'complete') {

        if (!props.multiple
            && layer.graphics.length > 1
            && e.graphic.geometry?.type === 'point'
        ) { // 绘制点 没有start事件
          layer.remove(layer.graphics.getItemAt(0)!)
        }
        
        emit('update:modelValue', [...layer.graphics])
      }
    })
    onUnmounted(() => {
      createHandle.remove()
    })
    /* create end */

    /* update */
    const updateHandle = sketchViewModel.on('update', (e) => {
      const layer = sketchViewModel.layer as GraphicsLayer
      if (e.state === 'complete') {
        emit('update:modelValue', [...layer.graphics])
      }
    })
    onUnmounted(() => {
      updateHandle.remove()
    })
    /* update end */

    return {
      sketchViewModel,
    }
  },
})
</script>
<template>
  <slot :sketch-view-model="sketchViewModel"></slot>
</template>
