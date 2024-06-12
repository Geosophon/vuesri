<script lang="ts" setup>
import { useParentView, useView } from '@vuesri-core/composables'
import { sMitter } from '@vuesri-core/shared'
import { createMitterToggleHandler } from '@vuesri-core/shared/mitter'
import { onBeforeUnmount, PropType } from 'vue'

const props = defineProps({
  /**
   * 视图双向同步
   */
  synchronization: {
    type: String as PropType<'one-way'|'two-way'>,
    default: 'one-way',
  },
  
})

type AllowedView = __esri.SceneView | __esri.MapView
const pView = useParentView() as AllowedView
const currentView = useView() as __esri.SceneView

const PMitterToggleHandler = createMitterToggleHandler(pView[sMitter])
const pExtentChangeHandler = new PMitterToggleHandler('watch:extent', async () => {
  
  if (pView.type === '3d') {

    if (cameraEqual(currentView.camera, pView.camera)) return

    // currentView.camera = pView.camera
    currentView.goTo(pView.camera, {
      animate: false,
    })


  } else {
    currentView.extent = pView.extent
  }
})


const MitterToggleHandler = createMitterToggleHandler(currentView[sMitter])

const extentChangeHandler = new MitterToggleHandler('watch:extent', async () => {

  if (pView.type === '3d') {
    if (cameraEqual(currentView.camera, pView.camera)) return
    pView.goTo(currentView.camera, {
      animate: false,
    })
  } else {
    pView.extent = currentView.extent
  }

})





if (props.synchronization === 'two-way') {
  extentChangeHandler.add()
  onBeforeUnmount(() => {
    extentChangeHandler.remove()
  })


}

pExtentChangeHandler.add()
onBeforeUnmount(() => {
  pExtentChangeHandler.remove()
})


function cameraEqual (
  camera1: __esri.Camera, 
  camera2: __esri.Camera,
) {
  const flag = (
    camera1.position.equals(camera2.position) &&
    camera1.heading === camera2.heading &&
    camera1.tilt === camera2.tilt &&
    camera1.fov === camera2.fov
  )
  return flag
}

</script>
<template>
  <slot></slot>
</template>
