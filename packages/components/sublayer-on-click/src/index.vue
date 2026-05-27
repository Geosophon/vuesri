<script lang="ts">
import { useSublayer, useView } from '@vuesri-core/composables'
import { props, emits } from './ctx'
import { defineComponent, onActivated, onDeactivated, onUnmounted } from 'vue'
import { extentFromScreenPoint, sMitter } from '@vuesri-core/shared'
import { createMitterToggleHandler } from '@vuesri-core/shared/mitter'
import { __VaView } from '@vuesri-core/components/view'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'

export default defineComponent({
  name: 'VaSublayerOnClick',
  props,
  emits,
  setup (props, { emit }) {
    const sublayer = useSublayer()
    const view = useView() as MapView | SceneView
    const mitter = view[sMitter] as __VaView.Mitter
    const MitterToggleHandler = createMitterToggleHandler(mitter)
    
    const clickHandler = new MitterToggleHandler('click', (e) => {

      const query = sublayer.createQuery()

      const extent = extentFromScreenPoint(view, {
        x: e.event.x,
        y: e.event.y,
      })

      query.geometry = extent
      query.outFields = ['*']


      for (const key in props.query) {
        query[key] = props.query[key]
      }
      
      sublayer.queryFeatures(query).then((res) => {
        emit('click', {
          ...e,
          featureSet: res,
          result: res.features[0],
          layer: sublayer,
        })
      })
    })


    clickHandler.add()
    onUnmounted(() => {
      clickHandler.remove()
    })
    onDeactivated(() => {
      clickHandler.remove()
    })
    onActivated(() => {
      clickHandler.add()
    })

    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
