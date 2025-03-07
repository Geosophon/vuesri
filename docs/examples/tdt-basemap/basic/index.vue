<script lang="ts" setup>
import { nextTick, reactive } from 'vue'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap, __VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VkfForm } from '@vunk/form'
import { formItems } from './form-config'
import { setData } from '@vunk/core'
const formData = reactive({
  type: 'img_w' as __VaTdtBasemap.Type,
  anno: false,
})
</script>
<template>
  <VaSceneView>
    <template #before>
      <VkfForm 
        :form-items="formItems"
        :data="formData"
        @set-data="setData(formData, $event)"
      ></VkfForm>
    </template>
    <VaTdtBasemap 
      :type="formData.type" 
      :anno="formData.anno" 
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>
  </VaSceneView>
</template>
