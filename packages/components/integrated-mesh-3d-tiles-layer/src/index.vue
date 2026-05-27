<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, watchEffect } from 'vue'
import { IntegratedMesh3DTilesLayer } from '@vuesri-core/arcgis/4.29'
import { useSceneView } from '@vuesri-core/composables'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { useRequestInterceptor } from '@vuesri-core/composables/config'
import { NormalObject } from '@vunk/core'
import { Map } from '@vuesri-core/arcgis'

export default defineComponent({
  name: 'VaIntegratedMesh3dTilesLayer',
  props,
  emits,
  setup (props, { emit }) {

    const view = useSceneView()
    const map = view.map as Map
    const layer = new IntegratedMesh3DTilesLayer({
      ...props.defaultOptions,
    })

    const { interceptorToggle } = useRequestInterceptor({
      urls: [
        new RegExp(`${props.url.split('/tileset.json')[0]}`),
      ],
      before: (e) => {

        if (props.token) {
          const headers = e.requestOptions.headers as NormalObject
          e.requestOptions.headers = {
            ...headers,
            Authorization: `Bearer ${props.token}`,
          }
        }
        // headers


      },
    })
    interceptorToggle.add()

    watchEffect(() => {
      layer.url = props.url
    })


    _VaLayerUse.useSetLayerBasicOptions(layer, props)
    _VaLayerUse.useScaleVisibleHandler(view, props, (v) => {
      layer.visible = v
    })
    _VaLayerUse.useAddLayer(map, layer, props)


    provide('vaLayer', layer)
    provide('vaIntegratedMesh3dTilesLayer', layer)


    emit('load', {
      view, layer,
    })




    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
