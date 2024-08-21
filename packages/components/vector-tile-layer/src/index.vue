<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, watchEffect } from 'vue'
import { VectorTileLayer } from '@vuesri-core/arcgis'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { useView, useRequestInterceptor } from '@vuesri-core/composables'

export default defineComponent({
  name: 'VaVectorTileLayer',
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const map = view.map


    if (props.url) {
      const { interceptorToggle } = useRequestInterceptor({
        urls: [props.url],
        before (params) {
          const query = params.requestOptions.query
          for (const key in props.customParameters) {
            query[key] = props.customParameters[key]
          }
        },
      })
      interceptorToggle.add()
    }

    const layer = new VectorTileLayer({
      style: props.style,
      url: props.url,
      ...props.defaultOptions,
    })
    watchEffect(() => {
      layer.customParameters = props.customParameters
    })
    
    provide('vaLayer', layer)
    provide('vaVectorTileLayer', layer)

    emit('load', {
      layer,
      view,
    })



    _VaLayerUse.useAddLayer(map, layer, props)
    _VaLayerUse.useSetLayerOptions(layer, props)

    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
