<script lang="ts" setup>
import { VaMapView, VaTdtBasemap } from '@vuesri/core'
import { VaVectorTileLayer } from '@vuesri-core/components/vector-tile-layer'
import { esriConfig } from '@vuesri-core/arcgis'
import { demoEnv } from '#e/shared/demo-env'
import { ref } from 'vue';
const base = import.meta.env.VITE_BASE_URL
// ref: https://openlayers.org/en/latest/examples/vector-tiles-4326.html
const url = base + '/data/mvt/style1.json'
const visible = ref(true)

// style1.json / tiles1.json 里不含任何 key，运行时统一给 maptiler 的请求补上
esriConfig.request.interceptors?.push({
  urls: /api\.maptiler\.com/,
  before (params) {
    const query = params.requestOptions.query
    if (query && !query.key) {
      query.key = demoEnv.maptilerKey
    }
  },
})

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
