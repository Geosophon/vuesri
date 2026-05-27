<template>
  <VaSceneView>
    <VaTdtBasemap :type="'img_w'" :spatialReference="{
      wkid: 3857
    }"></VaTdtBasemap>
    <VaGraphicsLayer :graphics="graphics3D" @load="handleLoad"></VaGraphicsLayer>
    <PointVue></PointVue>
  </VaSceneView>
</template>
<script lang="ts" setup>
import { Polygon, Polyline, Graphic, FillSymbol3DLayer, PolygonSymbol3D, SimpleLineSymbol } from '@vuesri-core/arcgis'
import { shallowRef, unref, watch } from 'vue'
import { VaGraphicsLayer, __VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import VaTdtBasemap from '@vuesri-core/components/tdt-basemap'
import PointVue from './point.vue'
import type SceneView from "@arcgis/core/views/SceneView";
import type arcgisCoreGraphic from "@arcgis/core/Graphic";

interface Props {
  rings?: number[][][],
  height?:number
}
const props = withDefaults(defineProps<Props>(), {
  rings: () => [
    [
      [121.25, 30],
      [121.3, 30.15],
      [121, 30.2],
      [121, 29.95],
      [121.25, 30],
    ],
  ], 
  height: 5000,
})

const getHeightPolylineGeometry = (rings:number[][][],height?: number) => {
  return new Polyline({
    paths: height
      ? [
        JSON.parse(JSON.stringify(rings))
          .flat(1)
          .map((item: number[]) => {
            item.push(height)
            return item
          }),
      ]
      : rings,
  })
}
const graphics3D = shallowRef<arcgisCoreGraphic[]>([])

const getNormalGraphic = (rings:number[][][], height?: number) => {
  /* 以 height 构建 有 z 的rings */
  const newRings = JSON.parse(JSON.stringify(rings))
  if (height) {
    newRings.forEach((item: number[][]) => {
      item.forEach((item2: number[]) => {
        item2.push(height)
      })
    })
  }

  const g = new Graphic({
    geometry: new Polygon({
      rings: newRings,
    }),
    symbol: new PolygonSymbol3D({
      // color: '#CEECF5',
      symbolLayers: [
        new FillSymbol3DLayer({
          
          material: {
            color: [0, 94, 217, 0.3],
          },

          
        }),
      ],
    }),
  })

  return g
}


// 初始化
const init3DGraphics = (rings:number[][][]) => {
  graphics3D.value = [
  // 图形本体
    // getNormalGraphic(rings, props.height),
    new Graphic({
      geometry: getHeightPolylineGeometry(rings,props.height),
      symbol: new SimpleLineSymbol({
        color: [0, 94, 217],
        width: 2,
      }),
    }),
    new Graphic({
      geometry: getHeightPolylineGeometry(rings,props.height / 3 * 2 ),
      symbol: new SimpleLineSymbol({
        color: [0, 94, 217],
        width: 1,
      }),
    }),
    new Graphic({
      geometry: getHeightPolylineGeometry(rings,props.height / 3),
      symbol: new SimpleLineSymbol({
        color: [0, 94, 217],
        width: 1,
      }),
    }),
    new Graphic({
      geometry: getHeightPolylineGeometry(rings),
      symbol: new SimpleLineSymbol({
        color: 'yellow',
        width: 1,
      }),
    }),
  ]
}

watch(() => props.rings,(rings) => {
  if (rings){
    init3DGraphics(unref(rings))
  }
},{immediate: true})


const handleLoad = async (e: __VaGraphicsLayer.LoadEvent) => {
  const view = e.view as SceneView
  await view.when()
  view.goTo({
    target: getNormalGraphic(unref(props.rings)).geometry,
  })
}
</script>
