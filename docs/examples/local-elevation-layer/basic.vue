<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaElevationLayer } from '@vuesri-core/components/elevation-layer'
import { VaLocalElevationLayer, __VaLocalElevationLayer } from '@vuesri-core/components/local-elevation-layer'
import { Polygon } from '@vuesri-core/arcgis'
import { VkfForm, __VkfForm } from '@vunk/form'
import { computed, reactive, shallowRef } from 'vue'
import { setData } from '@vunk/core'
import { VaSketch } from '@vuesri-core/components/sketch'
import { VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
const formdata = reactive({
  elevation: 0,
})
const fromItems:__VkfForm.FormItem[] = [
  {
    templateType: 'VkfSlider',
    prop: 'elevation',
    label: 'Elevation',
    min: -1000,
    max: 1000,
  },

]
const sketchValue = shallowRef<__esri.Graphic[]>([])


const geometry = computed(() => sketchValue.value[0]?.geometry as __esri.Polygon)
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
      :geometry="geometry"
      :elevation="formdata.elevation"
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
