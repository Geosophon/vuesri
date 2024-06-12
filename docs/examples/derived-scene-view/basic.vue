<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaDerivedSceneView } from '@vuesri-core/components/derived-scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
</script>
<template>
  <VaSceneView>
    <VaTdtBasemap type="img_c"></VaTdtBasemap>


    <template #after>
      <VaDerivedSceneView
        :pointer-events="'auto'"
        :synchronization="'two-way'"
      >
        <VaTdtBasemap type="vec_c"></VaTdtBasemap>
      </VaDerivedSceneView>
    </template>
  </VaSceneView>
</template>