<script lang="ts" setup>
import { VkCheckboxTree, __VkCheckboxTree } from '@vunk/skzz/components/checkbox-tree'
import { sleep } from '@vunk/core/shared/utils-promise'
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaViewUi } from '@vuesri-core/components/view-ui'
import { ref } from 'vue'

const checked = ref([])

const initData: __VkCheckboxTree.Data = [
  { 
    label: 'Root1',
    id: '1', 
    isLeaf: false,
    children: [
      {
        label: '1-1',
        id: '1-1',
        isLeaf: true,
      },
    ],
  }, 
  { 
    label: 'Root2',
    id: '2', 
    isLeaf: false,
  },
]

const getChildren: __VkCheckboxTree.GetChildren = async (data) => {
  await sleep(500)
  if (data.id === '2') {
    return [
      {
        label: `${data.label}-1`,
        id: `${data.id}-1`,
        isLeaf: true,
      },
      {
        label: `${data.label}-2`,
        id: `${data.id}-2`,
        isLeaf: true,
      },
    ] 
  }
}

</script>
<template>
  <VaSceneView>
    <template #before>
      <p>checked: {{ checked }}</p>
    </template>
    <VaTdtBasemap
      :type="'vec_c'"
      :spatialReference="{
        wkid: 4326
      }"
    ></VaTdtBasemap>
    <VaViewUi>
      <VkCheckboxTree
        :lazy="true"
        :data="initData"
        :getChildren="getChildren"
        :clearModelValue="true"
        v-model="checked"
      ></VkCheckboxTree>

    </VaViewUi>
  </VaSceneView>
  

</template>