<script lang="ts" setup>
import VaBasemapToggle from '@vuesri-core/components/basemap-toggle'
import VaBasemapToggleNextBasemap from '@vuesri-core/components/basemap-toggle-next-basemap'
import VaMapView from '@vuesri-core/components/map-view'
import VaTdtBasemap from '@vuesri-core/components/tdt-basemap'

</script>
<template>
  <VaMapView>
    <VaTdtBasemap :type="'img_c'" />

    <VaBasemapToggle :position="'bottom-leading'">
      <VaTdtBasemap :orphan="true" :type="'vec_c'">
        <VaBasemapToggleNextBasemap ></VaBasemapToggleNextBasemap >
      </VaTdtBasemap>
    </VaBasemapToggle>
    <slot></slot>
  </VaMapView>
</template>
