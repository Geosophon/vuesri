<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { Deferred } from '@vunk/core/shared/utils-promise'
import { reactive, ref } from 'vue'
import html2canvas from 'html2canvas'
import { AnyFunc } from '@vunk/core'
import type MapView from "@arcgis/core/views/MapView";

const tdtPcTk = 'f0175927031c1e12cb804b0c3b8cce4d'
const viewDef = new Deferred<MapView>()

const imgState = reactive({
  visible: false,
  src: '',

})

// ref: https://stackoverflow.com/questions/26783586/canvas-todataurl-returns-blank-image/26790802#26790802

const getContext = function (origFn: AnyFunc) {
  return function (this: unknown, type: string, attributes) {
    if (type === 'webgl' || type === 'webgl2') {
      attributes = Object.assign({}, attributes, {
        preserveDrawingBuffer: true,
      })
    }
    return origFn.call(this, type, attributes)
  }
}(HTMLCanvasElement.prototype.getContext) 

if (HTMLCanvasElement.prototype.getContext !== getContext) {
  HTMLCanvasElement.prototype.getContext = getContext
}



const toImg = async () => {
  const view = await viewDef.promise
  await view.when()
  const canvas = view.container.querySelector('canvas') as HTMLCanvasElement
  // div 转 img
  if (canvas) {
    imgState.src = canvas.toDataURL('image/png')
  }

  imgState.visible = true

}
</script>
<template>
<VaMapView :defaultOptions="{
  zoom: 7,
  center: [121.34822492731212, 28.95909791842632],
}" 
  @load="viewDef.resolve($event.view)"
>
  <template #before>
    <p>
      <ElButton
        @click="toImg"
      >导出</ElButton>
    </p>
  </template>
  
  <VaTdtBasemap 
    :type="'vec_w'"
    :token="tdtPcTk"
    :spatialReference="{
      wkid: 3857
    }"
  ></VaTdtBasemap>

  <ElDialog v-model="imgState.visible">
    <img 
      v-if="imgState.src" 
      :src="imgState.src" 
      
      />
  </ElDialog>
</VaMapView>
</template>
