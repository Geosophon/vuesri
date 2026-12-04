<script lang="ts" setup>
import { VaSceneView, __VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri/core'



// const map:__esri.Map = new Map({
//   basemap: 'arcgis-imagery',
// })
const defaultOptions: __esri.SceneViewProperties = {
  // map,
  viewingMode: 'local',
}
const MIN_HEIGHT = 5000  // 设置最小高度
const MAX_HEIGHT = 6003010  // 设置最大高度

const viewLoad:__VaSceneView.OnLoad = ({ view }) => {


  view.watch('camera', function (camera) {
    let height = camera.position.z  // 获取相机的z值，也就是高度
    if (height < MIN_HEIGHT) {
      camera.position.z = MIN_HEIGHT
      view.goTo(camera, {
        animate: false,
      })
    } else if (height > MAX_HEIGHT) {
      camera.position.z = MAX_HEIGHT
      view.goTo(camera, {
        animate: false,
      })
    }
  })
}
</script>
<template>
  <VaSceneView 
    :defaultOptions="defaultOptions"
    @load="viewLoad"
  >
    <VaTdtBasemap>
      
    </VaTdtBasemap>
  </VaSceneView>
</template>