<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { Map } from '@vuesri-core/arcgis'
import { __VaNavigationToggle, VaNavigationToggle } from '@vuesri-core/components/navigation-toggle'
import { ElButton } from 'element-plus'
import { ref } from 'vue'


const map:__esri.Map = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: __esri.SceneViewProperties = {
  map,
}
const navigationMode = ref<__VaNavigationToggle.NavigationMode>('rotate')

</script>
<template>
  <VaSceneView 
    :default-options="defaultOptions"
  >
    <template #before>
      <p>
        <ElButton
          @click="navigationMode = navigationMode === 'rotate' 
            ? 'pan' 
            : 'rotate'"
        >
          toggle
        </ElButton>
      </p>
    </template>
    <VaNavigationToggle
      :visible="true"
      :navigation-mode="navigationMode"
    ></VaNavigationToggle>
  </VaSceneView>
</template>