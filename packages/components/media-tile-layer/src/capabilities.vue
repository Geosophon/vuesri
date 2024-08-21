<script lang="ts" setup>
import { useMediaLayer } from '@vuesri-core/composables'
import { NormalObject } from '@vunk/core'
import { PropType } from 'vue'
import { fetchCapabilities } from './api'
import { Extent } from '@vuesri-core/arcgis'
import { MediaTileLayer } from './types'


const props = defineProps({
  url: {
    type: String,
    required: true,
  },
  layerName: {
    type: String,
    required: true,
  },
  headers: {
    type: Object as PropType<NormalObject>,
    default: () => ({}),
  },
  customParameters: {
    type: Object as PropType<NormalObject>,
    default: () => ({}),
  },

})

const layer = useMediaLayer() as MediaTileLayer


const capabilitiesPromise = rCapabilities()

const layerWhen = layer.when.bind(layer)

layer.when = (...args) => {
  return capabilitiesPromise.then(() => layerWhen(...args))
}


function rCapabilities () {
  return fetchCapabilities(props.url, {
    SERVICE: 'ZZTS',
    REQUEST: 'GetCapabilities',
    LAYER: props.layerName,
  }, 
  props.customParameters, {
    setRequestInit,
  }).then(res => {
    if (res.extent) {
      res.extent = new Extent(res.extent)
    }
    layer.maxScale = res.maxScale
    layer.minScale = res.minScale
    layer.capabilities = res
    layer.capabilitiesResponse = res
  })
}


function setRequestInit (config: RequestInit) {
  const headers = config.headers as Headers
  for (const key in props.headers) {
    headers.set(key, props.headers[key])
  }
  return config
}

</script>
<template>
  <slot></slot>
</template>
