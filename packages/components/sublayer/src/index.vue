<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide, watchEffect } from 'vue'
import { Sublayer, esriRequest } from '@vuesri-core/arcgis'
import { useLayer, useSublayers, useView } from '@vuesri-core/composables'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import type Extent from '@arcgis/core/geometry/Extent'
import type TileLayer from '@arcgis/core/layers/TileLayer'
import type MapImageLayer from '@arcgis/core/layers/MapImageLayer'

export default defineComponent({
  name: 'VaSublayer',
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const sublayers = useSublayers()
    const layer = useLayer() as MapImageLayer | TileLayer
   
    const sublayer = new Sublayer({
      ...props.defaultOptions,
    })

    const whenPromise = sublayer.when()
    const layerInfoPromise = rLayerInfo().then((res) => {
      sublayer.set('fullExtent', res.extent)
    })


    sublayer.when = async function (...args) {
      const [reslove, reject] = args
      return layerInfoPromise.then(() => {
        return whenPromise
      }).then((e) => {
        reslove?.(e)
        return e
      }).catch((err) => {
        reject?.(err)
      })
    }



    watchEffect(() => {
      sublayer.id = props.id
    })
    watchEffect(() => {
      if (props.renderer === undefined) return
      sublayer.renderer = props.renderer
    })
    watchEffect(() => {
      sublayer.definitionExpression = props.definitionExpression
    })

    _VaLayerUse.useSetLayerOptions(sublayer, props)
    _VaLayerUse.useAddLayer(sublayers, sublayer, props)

    provide('vaSublayer', sublayer)
    provide('vaLayer', sublayer)

    emit('load', { view, sublayers, sublayer })


 
    async function rLayerInfo () {
      await layer.when()
      const sublayerUrl = sublayer.url

      const res = await esriRequest(sublayerUrl,
        {
          query: {
            f: 'json',
          },
        })

      return res.data as {
        extent: Extent
      }
    }
    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
