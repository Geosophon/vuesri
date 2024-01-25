<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, shallowRef, watch, watchEffect } from 'vue'
import { WMTSLayer } from '@vuesri-core/arcgis'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { useView } from '@vuesri-core/composables'

export default defineComponent({
  name: 'VaWmtsLayer',
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const map = view.map

    const layer = new WMTSLayer({
      ...props.defaultOptions,

    })

    const sublayerReflect = shallowRef<
      Record<string, __esri.WMTSSublayer>
    >({})
    layer.when(() => {
      sublayerReflect.value = layer.sublayers.reduce((prev, cur) => {
        prev[cur.id] = cur as __esri.WMTSSublayer
        return prev
      }, {} as Record<string, __esri.WMTSSublayer>)
      console.log('sublayerReflect: ', sublayerReflect.value)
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


    watch(() => [
      props.activeLayer?.id,
      props.activeLayer?.imageFormat,
    ], ([id, imageFormat]) => {
      
      if (!id) return
 

      layer.when().then(() => {
        const beActiveLayer = sublayerReflect.value[id]
        
        if (imageFormat) {
          beActiveLayer.imageFormat = imageFormat as string
        }

        layer.activeLayer = beActiveLayer as __esri.WMTSSublayer
        console.log('layer.activeLayer: ', layer.activeLayer)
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
