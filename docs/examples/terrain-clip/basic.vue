<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaElevationLayer } from '@vuesri-core/components/elevation-layer'
import { VaLocalElevationLayer, __VaLocalElevationLayer } from '@vuesri-core/components/local-elevation-layer'
import { VaTerrainClip, __VaTerrainClip } from '@vuesri-core/components/terrain-clip'
import { Polygon } from '@vuesri-core/arcgis'
import { VkfForm, __VkfForm } from '@vunk/form'
import { computed, reactive, shallowRef } from 'vue'

const sketchStatus = shallowRef<__VaTerrainClip.Status>('complete')
const sketchValue = shallowRef<__esri.Graphic[]>([])

const handleCreate = () => {
  sketchValue.value = []
  sketchStatus.value = 'create'
}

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
      <p>
        <ElButton @click="handleCreate">
          创建
        </ElButton>

        <ElButton @click="sketchStatus = 'update'">
          更新
        </ElButton>

        <ElButton @click="sketchStatus = 'complete'">
          完成
        </ElButton>
      </p>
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

    <VaTerrainClip
      v-model:status="sketchStatus"
      v-model="sketchValue"
    >
    </VaTerrainClip>


    <template #after>
      <pre>{{ sketchValue }}</pre>
    </template>
  </VaSceneView>
</template>
