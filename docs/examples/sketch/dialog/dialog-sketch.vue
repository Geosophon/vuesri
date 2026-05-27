<script lang="ts" setup>
import { VaSketch } from '@vuesri-core/components/sketch'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { ref, shallowRef, watch, watchEffect } from 'vue'
import { useView } from '@vuesri-core/composables'
import { Deferred } from '@vunk/core/shared/utils-promise'
import { VkAsyncTeleport } from '@vunk/core'
import { DocumentChecked } from '@element-plus/icons-vue'
import { VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import type MapView from "@arcgis/core/views/MapView";
import type SceneView from "@arcgis/core/views/SceneView";
import type Graphic from "@arcgis/core/Graphic";

const props = defineProps({
  modelValue: {
    type: Array<Graphic>,
    default: () => [],
  },
})
const emit = defineEmits(['update:modelValue'])

const dialogShow = ref(false)
const pView = useView() as SceneView
const viewDef = new Deferred<MapView>()

/* 同步 pView 和 viewDef 中 view 的extent */
pView.watch('extent', async (e) => {
  if (dialogShow.value) return
  const view = await viewDef.promise
  view.extent = e
})
viewDef.promise.then(view => {
  view.watch('extent', (e) => {
    if (dialogShow.value)  {
      pView.extent = e.extent
    }
  })
})
/* 同步 pView 和 viewDef 中 view 的extent /> */

const layerGraphics = shallowRef(props.modelValue.map(item => item.clone()))
watch(() => props.modelValue, (gs) => {
  // 在画板中 操作的内容应当是 原图层graphics的副本
  layerGraphics.value = gs.map(item => item.clone())
})

const doSave = () => {
  emit(
    'update:modelValue', 
    layerGraphics.value,
  )
  dialogShow.value = false
}

</script>
<template>
  <p><ElButton @click="dialogShow = true">open</ElButton></p> 
  <ElDialog :title="'绘制图斑'" v-model="dialogShow" :draggable="true">
    <VaMapView @load="(e) => viewDef.resolve(e.view)">
      <VaTdtBasemap 
        :type="'img_w'"
        :anno="false" 
      
        :spatial-reference="{
          wkid: 3857
        }"
      ></VaTdtBasemap>

      <VaGraphicsLayer>
        <VaSketch class="esri-sketch-dialog-with-save"
          v-model="layerGraphics"
        >
          <VkAsyncTeleport :to="'.esri-sketch-dialog-with-save .esri-sketch__panel'" :sleep="800">
            <div class="esri-sketch__section">
              <ElIcon
                class="esri-sketch-ui-save esri-widget--button"
                @click="doSave"
              >
                <DocumentChecked></DocumentChecked>
              </ElIcon>
            </div>
          </VkAsyncTeleport>
        </VaSketch>
      </VaGraphicsLayer>

      <template #after>
        {{  layerGraphics.map(item => item.geometry)  }}
      </template>
    </VaMapView>
  </ElDialog>
</template>
