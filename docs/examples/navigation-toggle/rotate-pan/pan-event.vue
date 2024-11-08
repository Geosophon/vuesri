<script lang="ts" setup>
import { Point } from '@vuesri-core/arcgis'
import { useSceneView } from '@vuesri-core/composables'
import { onBeforeUnmount, reactive } from 'vue'
const sceneView = useSceneView()

const dragState = reactive({
  start: { x: 0, y: 0 },
  isPanning: false,
})

sceneView.when(() => {
// 鼠标中键事件 不传播到其他事件
  sceneView.container?.addEventListener('mousedown', (event) => {
    event.button === 1 && event.preventDefault()
  })

})




let startCenter = new Point()
const handler = sceneView.on('drag', (event) => {
  // 禁用右键事件
  event.button === 2 && event.stopPropagation()

  // 鼠标中键事件
  if (event.button === 1) {
    // 禁用默认事件
    event.stopPropagation()
    

    // 平移地图
    if (event.action === 'start') {
      // 记录初始拖拽位置和初始地图中心
      dragState.start = { x: event.x, y: event.y }
      startCenter = sceneView.center.clone() 
      dragState.isPanning = true
    } else if (event.action === 'update' && dragState.isPanning) {
      // 计算拖动的偏移量（以像素为单位）
      const dx = event.x - dragState.start.x
      const dy = event.y - dragState.start.y

      // 根据屏幕偏移量转换成地图单位的偏移量
      const screenPoint = sceneView.toScreen(startCenter)
      screenPoint.x -= dx
      screenPoint.y -= dy

      // 将屏幕点转换回地图点
      const mapPoint = sceneView.toMap(screenPoint)

      // 使用 goTo 方法实现平移效果
      sceneView.center = mapPoint
    } else if (event.action === 'end') {
      // 结束拖动
      dragState.isPanning = false
    }
  }

})

onBeforeUnmount(() => {
  handler.remove()
})


</script>
<template>
  <slot></slot>
</template>