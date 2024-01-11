<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, shallowRef, watch, watchEffect } from 'vue'
import { WMTSLayer } from '@vuesri-core/arcgis'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { useView } from '@vuesri-core/composables'

export default defineComponent({
  name: 'VaWmtsLayer',
  emits,
  props,
  setup (props, { emit }) {
    const view = useView()
    const map = view.map

    const layer = new WMTSLayer({
      ...props.defaultOptions,
    })

    const sublayerReflect = shallowRef<Record<string, __esri.WMTSSublayer>>({})
    layer.when(() => {
      sublayerReflect.value = layer.sublayers.reduce((prev, cur) => {
        prev[cur.id] = cur
        return prev
      }, {} as Record<string, __esri.WMTSSublayer>)
    })

    watchEffect(() => {
      layer.url = props.url as string
    })

    watchEffect(() => {
      layer.serviceMode = props.serviceMode 
    })

    watchEffect(() => {
      layer.customParameters = props.customParameters 
    })

    watchEffect(() => {
      if (!props.sublayers) return  
      layer.sublayers = props.sublayers as unknown as __esri.Collection<__esri.WMTSSublayer>

    })


    watch(() => props.activeLayer?.id, (v) => {
      if (!v) return
      layer.when().then(() => {
        layer.activeLayer = sublayerReflect.value[v]
        layer.refresh()
      })
    }, { immediate: true })

    watchEffect(() => {
      layer.title = props.title as string
    })

    
    _VaLayerUse.useSetLayerOptions(layer, props)
    _VaLayerUse.useAddLayer(map, layer, props)
    
    provide('vaLayer', layer)
    provide('vaWmtsLayer', layer)

    
    emit('load', { view, layer })
    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
