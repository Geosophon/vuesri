<script lang="ts" setup>
import { VaViewUi } from '@vuesri-core/components/view-ui'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
</script>
<template>
<VaMapView>
  <VaTdtBasemap :type="'vec_c'"></VaTdtBasemap>
  <VaViewUi :position="'bottom-leading'">
    ViewUi
  </VaViewUi>
</VaMapView>
</template>
