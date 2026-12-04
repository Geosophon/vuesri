<script lang="ts" setup>
import { VkAsyncTeleport } from '@vunk/core'
import { VaSketch } from '@vuesri-core/components/sketch'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { DocumentChecked } from '@element-plus/icons-vue'
import { ElIcon, ElMessage } from 'element-plus'

const doSave = () => {
  ElMessage({
    type: 'success',
    message: 'Saved!',
  })
}
</script>
<template>
<VaMapView>
  <VaTdtBasemap></VaTdtBasemap>
  <VaSketch class="esri-sketch-with-save">
    <VkAsyncTeleport :to="'.esri-sketch-with-save .esri-sketch__panel'" :sleep="2400" >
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
</VaMapView>

</template>
