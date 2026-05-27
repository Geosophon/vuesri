<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaElevationLayer } from '@vuesri-core/components/elevation-layer'
import { VaLocalElevationLayer, __VaLocalElevationLayer, LocalElevationGeometryRenderer, LocalElevationRenderer } from '@vuesri-core/components/local-elevation-layer'
import { VkfForm, __VkfForm } from '@vunk/form'
import { reactive, shallowRef, watchEffect } from 'vue'
import { setData } from '@vunk/core'
import { VaSketch } from '@vuesri-core/components/sketch'
import { VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import type Graphic from "@arcgis/core/Graphic";

const formdata = reactive({
  type: 'default',
  elevation: 0,
})
const fromItems:__VkfForm.FormItem[] = [
  {
    templateType: 'VkfRadio',
    prop: 'type',
    label: 'Type',
    options: [
      {
        label: 'default',
        value: 'default',
      },
      {
        label: 'geometry',
        value: 'geometry',
      },
    ],

  },
  {
    templateType: 'VkfSlider',
    prop: 'elevation',
    label: 'Elevation',
    min: -1000,
    max: 1000,
    templateIf: (data) => data?.type === 'default',
  },

]
const sketchValue = shallowRef<Graphic[]>([])


// 默认
const renderer = shallowRef<LocalElevationRenderer>(new LocalElevationGeometryRenderer({}))

watchEffect(() => {
  if (formdata.type === 'geometry') {
    renderer.value = new LocalElevationGeometryRenderer({})
  } else {
    renderer.value = new LocalElevationRenderer({
      defaultElevation: formdata.elevation,
    })
  }
})



const handleLoad:__VaLocalElevationLayer.OnLoad = async ({ view, layer }) => {
  await view.when()
  await layer.when()

  view.goTo(layer.fullExtent, {
    animate: false,
  })
}
</script>
<template>
  <VaSceneView
    :default-options="{
      zoom: 2
    }"
  >
    <template #before>
      <VkfForm
        :form-items="fromItems"
        :data="formdata"
        @setData="setData(formdata, $event)"
      ></VkfForm>
    </template>
    <VaTdtBasemap 
      :type="'vec_w'"
      :anno="false" 
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>
    <VaElevationLayer
      url="https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer"
    >
    </VaElevationLayer>

    <VaLocalElevationLayer
      :source="sketchValue"
      :renderer="renderer"
      @load="handleLoad"
    >
    </VaLocalElevationLayer>
  
    <VaGraphicsLayer>
      <VaSketch
        v-model="sketchValue"
        :available-creature-tools="['polygon']"
        :default-options="{
          visibleElements: {
            selectionTools: {
              'lasso-selection': false,
              'rectangle-selection': false
            }
          }
        }"
      >
      </VaSketch>
    </VaGraphicsLayer>

    <template #after>
      <pre>{{ sketchValue }}</pre>
    </template>
  </VaSceneView>
</template>
