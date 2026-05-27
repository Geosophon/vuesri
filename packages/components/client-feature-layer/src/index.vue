<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, nextTick, provide, watch, watchEffect } from 'vue'
import { useView } from '@vuesri-core/shared/use'
import { _VaLayerUse } from '@vuesri-core/components/layer'

import { _VaFeatureLayerUse } from '@vuesri-core/components/feature-layer'
import { VaLayerHitEvents, _VaLayerHitEventsCtx } from '@vuesri-core/components/layer-hit-events'
import { FeatureLayer, Graphic, Map } from '@vuesri-core/arcgis'
import mitt from 'mitt'
import { sMitter } from '@vuesri-core/shared/symbol'
import type Field from '@arcgis/core/layers/support/Field'

export default defineComponent({
  name: 'VaClientFeatureLayer',
  components: {
    VaLayerHitEvents,
  },
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const map = view.map as Map
    const hitEmits = _VaLayerHitEventsCtx.createOnEmits(emit)
    // core
    const layer = new FeatureLayer({
      source: props.source,
      ...props.defaultOptions,
    })
    layer[sMitter] = mitt()

    const mitter = layer[sMitter]

    _VaFeatureLayerUse.useSetLayerOptions(layer, props)
    _VaFeatureLayerUse.useSetLayerSpatialReference(view, layer, props)
    
    watchEffect(() => {
      layer.geometryType = props.geometryType
    })
    watchEffect(() => {
      layer.objectIdField = props.objectIdField
    })
    watchEffect(() => {
      layer.fields = props.fields as unknown as Field[]
    })

    _VaLayerUse.useAddLayer(map, layer, props)

    watch(() => props.source, (v, ov) => {
      nextTick().then(() => {  // 让defaultFields生成
        const updateFeatures: Graphic[] = []
        // 从 v中减去 ov中有的id
        // 从 ov中减去 v中有的id
        const addMap = (v as Graphic[]).reduce((a, c) => {
          const id = c.attributes[props.objectIdField]
          a[id] = c
          return a
        }, {} as Record<string, Graphic>)

        const delMap = (ov as Graphic[]).reduce((a, c) => {
          const id = c.attributes[props.objectIdField]
          if (Reflect.has(addMap, id)) {
            updateFeatures.push(c)
            Reflect.deleteProperty(addMap, id)
          } else {
            a[id] = c
        
          }
          return a
        }, {} as Record<string, Graphic>)


        const addFeatures: Graphic[] = []
        const deleteFeatures: Graphic[] = []
        for (const key in addMap) {
          addFeatures.push(addMap[key])
        }
        for (const key in delMap) {
          deleteFeatures.push(delMap[key])
        }

        return {
          addFeatures,
          deleteFeatures,
          updateFeatures,
        }
      }).then((editObj) => {
        return layer.applyEdits(editObj)
      }).then(() => {
        // [TODO] 为了刷新某些renderer
        if (props.forceUpdate) {
          layer.visible = false
          layer.visible = true
        }
        return { view, layer }
      }).then(changeEvent => {
        mitter.emit('change', changeEvent)
        emit('change', changeEvent)
      })

    })

    provide('vaLayer', layer)
    provide('vaFeatureLayer', layer)
    emit('load', { view, layer })
    return {
      hitEmits,
    }
  },
})
</script>
<template>
  <VaLayerHitEvents
    v-on="hitEmits"
  ></VaLayerHitEvents>
  <slot></slot>
</template>
