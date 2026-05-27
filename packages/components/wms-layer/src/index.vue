<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, watchEffect } from 'vue'
import { Extent, WMSLayer } from '@vuesri-core/arcgis'
import { useView } from '@vuesri-core/composables'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { Layer, ResourceInfoLayer } from './types'
import type WMSSublayer from '@arcgis/core/layers/support/WMSSublayer'
import type Collection from '@arcgis/core/core/Collection'

export default defineComponent({
  name: 'VaWmsLayer',
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const map = view.map
    const layer = new WMSLayer({
      ...props.defaultOptions,
    }) as Layer

    watchEffect(() => {
      layer.url = props.url
    })
    watchEffect(() => {
      layer.customParameters = props.customParameters
      layer.refresh()
    })
    watchEffect(() => {
      if (props.sublayers) {
        layer.sublayers = props.sublayers as unknown as Collection<WMSSublayer>
        setInfoToSublayer()
      }
    })
    layer.when(setInfoToSublayer)
    
  
  
    
    _VaLayerUse.useSetLayerOptions(layer, props)
    _VaLayerUse.useAddLayer(map, layer, props)
    
    provide('vaLayer', layer)
    provide('vaWmsLayer', layer)
    
    emit('load', {
      layer,
      view,
    })


    /**
     * 手动指名 sublayers ，SDK不会将远程信息添加到 sublayers 中
     * 这里需要手动添加
     */
    function setInfoToSublayer () {
      console.log('setInfoToSublayer', layer.resourceInfo)
      if (props.sublayers?.length && layer.resourceInfo) {

        const layerReflect = layer.resourceInfo.layers.reduce((acc, layer) => {
          acc[layer.name] = layer
          return acc
        }, {} as Record<string, ResourceInfoLayer>)

        const layerReflectByTitle = layer.resourceInfo.layers.reduce((acc, layer) => {
          acc[layer.title] = layer
          return acc
        }, {} as Record<string, ResourceInfoLayer>)


        layer.sublayers.forEach((sublayer) => {
       
          let name =  sublayer.name
          if (name.includes(':')) {
            name = name.split(':')[1]
          }

          const layerInfo = layerReflect[name]
      

          if (layerInfo) {
            // 如果没有设置 title ，则使用服务端的 title
            sublayer.title || (sublayer.title = layerInfo.title)
            sublayer.maxScale || (sublayer.maxScale = layerInfo.maxScale)
            sublayer.minScale || (sublayer.minScale = layerInfo.minScale)
            sublayer.fullExtent || (
              sublayer.fullExtent = new Extent(layerInfo.extent)
            )

          }

          const layerInfoByTitle = layerReflectByTitle[name]

          if (layerInfoByTitle) {
            sublayer.maxScale || (sublayer.maxScale = layerInfoByTitle.maxScale)
            sublayer.minScale || (sublayer.minScale = layerInfoByTitle.minScale)
            sublayer.fullExtent || (
              sublayer.fullExtent = new Extent(layerInfoByTitle.extent)
            )
          }
        })
      }

    }

    return {
      layer,
    }
  },
})
</script>
<template>
  <slot></slot>
</template>
