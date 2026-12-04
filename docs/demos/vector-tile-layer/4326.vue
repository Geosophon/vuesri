<script lang="ts" setup>
import { VaMapView, VaTdtBasemap } from '@vuesri/core'
import { VaVectorTileLayer } from '@vuesri-core/components/vector-tile-layer'
import { ref } from 'vue';
const base = import.meta.env.VITE_BASE_URL
// ref: https://openlayers.org/en/latest/examples/vector-tiles-4326.html
const url = base + '/data/mvt/style1.json'
const visible = ref(true)

</script>
<template>
  <VaMapView>
    <template #before>
      <p> 
        <el-button @click="visible = !visible" type="primary">
          {{ visible ? '隐藏' : '显示' }}
        </el-button>  
      </p>
    </template>
    <VaTdtBasemap></VaTdtBasemap>
    <VaVectorTileLayer
      :visible="visible"
      :default-options="{ url }"
    ></VaVectorTileLayer>
  </VaMapView>
</template>
