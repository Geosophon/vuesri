<script lang="ts" setup>
import { nextTick, onUnmounted, reactive, ref, shallowRef } from 'vue'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import {
  VaTdtBasemap,
  __VaTdtBasemap,
} from '@vuesri-core/components/tdt-basemap'
import { LoadEvent } from '@vuesri-core/components/scene-view/src/types'
import ElevationLayer from 'esri/layers/ElevationLayer'
import Camera from 'esri/Camera'
import { VaTerrainClip } from '@vuesri-core/components/terrain-clip'
import {
  VaViewWhen,
  VaGraphicsLayer,
  VaSketch,
  __VaSketch,
  useSceneView,
} from '@vuesri/core'
import {
  PolygonSymbol3D,
  FillSymbol3DLayer,
  Graphic,
  SimpleFillSymbol,
} from '@vuesri-core/arcgis'
import Polygon from 'esri/geometry/Polygon'
import { SpatialReference } from 'esri/geometry'
import { useDebounceFn } from '@vueuse/core'

let scenView: __esri.SceneView | null = null
const layerGraphics = shallowRef<__esri.Graphic[]>([
  new Graphic({
    geometry: new Polygon({
      rings: [
        [
          [13013563.300632965, 3209781.457826873, 0],
          [13015199.97971089, 3207218.6723877783, 0],
          [13013074.747697141, 3206942.0471610143, 0],
          [13011446.005559763, 3209130.7896831837, 0],
          [13013563.300632965, 3209781.457826873, 0],
        ],
      ],
      spatialReference: new SpatialReference({
        wkid: 102100,
      }),
    }),
    symbol: new PolygonSymbol3D({
      symbolLayers: [
        new FillSymbol3DLayer({
          material: {
            // color: [40, 198, 255, 0.5],
            color: [255, 255, 255, 0.5],
          },
        }),
      ],
    }),
  }),
])
const graphics = shallowRef<__esri.Graphic[]>(layerGraphics.value)

let sketchInstance: __esri.Sketch | null = null

const formData = reactive({
  type: 'img_w' as __VaTdtBasemap.Type,
  anno: false,
})

const handleLoad = async (e: LoadEvent) => {
  const { view } = e
  scenView = view
  await view.when()
  let elevationLayer = new ElevationLayer({
    url: 'https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer',
    id: 'baseElevationLayer',
  })
  view.map.ground.layers.add(elevationLayer)
  const camera = new Camera({
    position: {
      latitude: 27.65,
      longitude: 116.9,
      z: 2000,
    },
    tilt: 63,
    fov: 55,
  })
  view.goTo(camera, {
    duration: 0,
  })
}

const handleCreate = () => {
  if (!sketchInstance) return
  sketchInstance.create('polygon')
}

const initViewModel = (viewModel: __esri.SketchViewModel) => {
  viewModel.polygonSymbol = new PolygonSymbol3D({
    symbolLayers: [
      new FillSymbol3DLayer({
        material: {
          // color: [40, 198, 255, 0.5],
          color: [255, 255, 255, 0.5],
        },
      }),
    ],
  })
  viewModel.snappingOptions.enabled = true
  viewModel.labelOptions.enabled = true
  viewModel.defaultUpdateOptions = {
    tool: 'reshape',
    reshapeOptions: {
      edgeOperation: 'offset',
    },
  }
}

const sketchLoad = async ({ sketch }: __VaSketch.LoadEvent) => {
  sketchInstance = sketch
  initViewModel(sketch.viewModel)
  const graphic = layerGraphics.value.at(-1)
  if (!graphic) return
  sketch.update(graphic)
}

const sketchComplete = async (
  e: __esri.SketchCreateEvent | __esri.SketchUpdateEvent,
) => {
  if (e.type === 'create') {
    const graphic = graphics.value.at(-1)
    if (!graphic) return
    const polygon = graphic.geometry as __esri.Polygon
    polygon.rings[0].forEach((item) => {
      const height = item[2]
      if (height || height !== 0) {
        // 200表示开挖的深度
        item[2] = height - 200
      }
    })
  }
  layerGraphics.value = [...graphics.value]
}

const sketchUpdate = (e: __esri.SketchUpdateEvent) => {
  if (e.state === 'active') {
    layerGraphics.value = [...graphics.value]
  }
}
onUnmounted(() => {
  sketchInstance?.cancel()
  layerGraphics.value = graphics.value = []
})
</script>
<template>
  <div class="m-b-2">
    <ElButton @click="handleCreate">
      创建
    </ElButton>
  </div>
  <VaSceneView
    class="!h-100"
    @load="handleLoad"
  >
    <VaTdtBasemap
      :type="formData.type"
      :anno="formData.anno"
      :spatial-reference="{
        wkid: 3857,
      }"
    ></VaTdtBasemap>
    <VaViewWhen>
      <VaSketch
        v-show="false"
        v-model="graphics"
        :orphan="true"
        @load="sketchLoad"
        @update="sketchUpdate"
        @complete="sketchComplete"
      >
        <VaTerrainClip :graphics="layerGraphics"></VaTerrainClip>
      </VaSketch>
    </VaViewWhen>
  </VaSceneView>
</template>
