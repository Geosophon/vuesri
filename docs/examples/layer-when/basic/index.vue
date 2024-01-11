<script lang="ts" setup>
import { VaMapView } from '@vuesri-core/components/map-view'
import SubNode from './sub-node.vue'
import { VaLayerWhen } from '@vuesri-core/components/layer-when'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'
</script>
<template>
<VaMapView>
  <VaTdtBasemap></VaTdtBasemap>
  <template #after>

    <VaServerFeatureLayer
      :url="'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0'"
    >
      <VaLayerWhen>
        <SubNode></SubNode>
      </VaLayerWhen>
    </VaServerFeatureLayer>
  </template>

</VaMapView>

</template>
