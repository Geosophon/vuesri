<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, onMounted, onUnmounted } from 'vue'
import LocalElevation from './LocalElevation'
import { useView } from '@vuesri/core'
import { watchDebounced } from '@vueuse/core'
export default defineComponent({
  name: 'SkVaTerrainClip',
  props,
  emits,
  setup (props) {
    const view = useView() as __esri.SceneView

    const createElevationLayer = async (
      polygon: __esri.Polygon,
      height: number,
      layerId = '',
    ) => {
      const layer = new LocalElevation(
        polygon.clone(),
        height,
        view,
      ) as __esri.ElevationLayer
      layer.id = layerId || 'customElevationLayer' + crypto.randomUUID()
      view.map.ground.layers.add(layer)
    }

    // 获取面的最低点高度
    const getPolygonMinHeightPoint = (polygon: __esri.Polygon) => {
      let minHeight = 999999
      let point: number[] = []
      for (let i = 0; i < polygon.rings[0].length; i++) {
        if (polygon.rings[0][i][2] < minHeight) {
          minHeight = polygon.rings[0][i][2]
          point = polygon.rings[0][i]
        }
      }
      return point
    }

    const clearCustomElevationLayer = () => {
      const list = view.map.ground.layers.filter((item) =>
        item.id.includes('customElevationLayer'),
      )
      list.forEach((item) => {
        view.map.ground.layers.remove(item)
        item.destroy()
      })
    }

    onMounted(async () => {
      await view.map.ground.layers.at(0)?.when()
      watchDebounced(
        () => props.graphics,
        async (graphics) => {
          clearCustomElevationLayer()
          graphics.forEach((graphic) => {
            if (graphic.geometry.type !== 'polygon') return
            const polygon = graphic.geometry as __esri.Polygon
            const initMinHeight = getPolygonMinHeightPoint(polygon)[2]
            createElevationLayer(
              polygon,
              initMinHeight,
              graphic.attributes?.layerId,
            )
          })
        },
        { debounce: 500, immediate: true },
      )
      // watch( () => props.graphics,async (graphics) => {
      //   clearCustomElevationLayer()
      //   graphics.forEach(graphic => {
      //     if (graphic.geometry.type !== 'polygon') return
      //     const polygon = graphic.geometry as __esri.Polygon
      //     const initMinHeight = getPolygonMinHeightPoint(polygon)[2]
      //     createElevationLayer(polygon, initMinHeight,graphic.attributes?.layerId)
      //   })

      // },{immediate: true})
    })

    onUnmounted(() => {
      clearCustomElevationLayer()
    })

    return {}
  },
})
</script>
<template>
  <div>
    <slot></slot>
  </div>
</template>
