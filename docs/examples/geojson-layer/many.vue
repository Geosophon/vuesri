<script lang="ts" setup>
import { VaGeojsonLayer, __VaGeojsonLayer } from '@vuesri-core/components/geojson-layer'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { PolygonSymbol3D, ExtrudeSymbol3DLayer, SimpleRenderer } from '@vuesri-core/arcgis'
import { VaSceneView } from '@vuesri/core'
import { VkfForm, __VkfForm } from '@vunk/form'

const base = import.meta.env.VITE_BASE_URL

import { reactive } from 'vue'
import { setData } from '@vunk/core'
import { useReloaded } from '@vunk/core/composables'

const formdata = reactive({
  url: base + '/data/geojson/polygon10w.json',
})
const reload = useReloaded(() => formdata.url)
const formItems: __VkfForm.FormItem[] = [
  {
    templateType: 'VkfRadio',
    prop: 'url',
    options: [
      {
        label: '10w',
        value: base + '/data/geojson/polygon10w.json',
      },
      {
        label: '5w',
        value: base + '/data/geojson/polygon5w.json',
      },
      {
        label: '1w',
        value: base + '/data/geojson/polygon1w.json',
      },
      
    ],
  },
]


const renderer =  new SimpleRenderer({
  symbol: new PolygonSymbol3D({
    symbolLayers: [
      new ExtrudeSymbol3DLayer({
        size: 100,  // 100,000 meters in height
        material: { color: 'red' },
      }),
    ],

  }),

})




const layerClick:__VaGeojsonLayer.OnClick = ({ result }) => {
  console.log(result)
}

const layerLoad:__VaGeojsonLayer.OnLoad = async (e) => {
  const view = e.view as __esri.SceneView
  await e.layer.when()
  view.goTo(e.layer.fullExtent)
}

</script>
<template>
  <VaSceneView>
    <template #before>
      <VkfForm
        :form-items="formItems"
        :data="formdata"
        @set-data="setData(formdata, $event)"
      ></VkfForm>
    </template>

    <VaTdtBasemap
      :type="'vec_w'"
      :spatial-reference="{
        wkid: 3857,
      }"
    ></VaTdtBasemap>
    <VaGeojsonLayer
      v-if="reload"
      :cursor="'pointer'"
      :geometry-type="'polygon'"
      :url="formdata.url"
      :renderer="renderer"
      @load="layerLoad"
      @click="layerClick"
    >
    </VaGeojsonLayer>
  </VaSceneView>
</template>
