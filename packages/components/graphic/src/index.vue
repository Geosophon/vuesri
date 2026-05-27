<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, inject, provide, watchEffect } from 'vue'
import { useView } from '@vuesri-core/shared/use'
import { Graphic } from '@vuesri-core/arcgis'
import { useAddGraphic } from './use'
import { useSetVisible } from '@vuesri-core/composables/attrs'
import { VaGraphicHitEvents, _VaGraphicHitEventsCtx } from '@vuesri-core/components/graphic-hit-events'
import type SpatialReference from '@arcgis/core/geometry/SpatialReference'
import type Geometry from '@arcgis/core/geometry/Geometry'
import type GraphicsLayer from '@arcgis/core/layers/GraphicsLayer'

export default defineComponent({
  name: 'VaGraphic',
  components: {
    VaGraphicHitEvents,
  },
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const layer = inject<GraphicsLayer|null>('vaGraphicsLayer', null)
    const graphics = layer?.graphics || view.graphics
    const eventsOnEmits = _VaGraphicHitEventsCtx.createOnEmits(emit)
    
    // core
    const graphic = new Graphic({
      ...props.defaultOptions,
    })

    useSetVisible(graphic, props)
    watchEffect(() => {
      const hasSpatial = props.geometry?.spatialReference

      // 如果是 null 会清除 geometry
      // 如果 是 polygon,polygon.rings.length < 3 会被忽略
      graphic.geometry = props.geometry as Geometry

      !hasSpatial && graphic.geometry && view.when(() => {
        if (!graphic.geometry) return
        graphic.geometry.spatialReference = (props.spatialReference || view.spatialReference) as SpatialReference
      })

    })
    watchEffect(() => {
      graphic.attributes = props.attributes
    })
    watchEffect(() => {
      if (!props.symbol) return
      graphic.symbol = props.symbol
    })

    useAddGraphic(graphics, graphic, props)

    provide('vaGraphic', graphic)


    emit('load', { view, graphic })
    return {
      eventsOnEmits,
      graphic,
    }
  },
})
</script>
<template>
  <VaGraphicHitEvents v-on="eventsOnEmits"></VaGraphicHitEvents>
  <slot
    :graphic="graphic"
    :geometry="graphic.geometry"
    :attributes="graphic.attributes"
  ></slot>
</template>
