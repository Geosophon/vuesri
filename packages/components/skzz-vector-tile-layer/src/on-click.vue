<script lang="ts" setup>
import { createMitterToggleHandler } from '@vuesri-core/shared/mitter'
import { sMitter, useView } from '@vuesri/core'
import { onActivated, onDeactivated, onUnmounted } from 'vue'
import { rFeatureInfo } from './api'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'

const props = defineProps({
  token: {
    type: String,
    default: '',
  },
  baseUrl: {
    type: String,
    default: '',
  },
  layerName: {
    type: String,
    default: '',
  },
})
const emit = defineEmits({
  click: null,
})


const view =  useView() as MapView | SceneView

const mitter = view[sMitter]
const MitterToggleHandler = createMitterToggleHandler(mitter)

const clickHandler = new MitterToggleHandler('click', async (e) => {

  rFeatureInfo(props.baseUrl + '/vector/getVectorInfo', {
    token: props.token,
    layerName: props.layerName,
    latitude: e.event.mapPoint.latitude,
    longitude: e.event.mapPoint.longitude,
  }).then(requestResponse => {

    emit('click', {
      ...e,
      requestResponse,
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




</script>

<template>
  <slot></slot>
</template>
