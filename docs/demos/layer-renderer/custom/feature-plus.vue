<script lang="ts" setup>
import { ref } from 'vue'
import { VaServerFeatureLayer, VaViewWhen, VaFeaturePopupLayer } from '@vuesri/core'
const data = ref('')

</script>
<template>
      <VaServerFeatureLayer>
        <VaViewWhen>
          <template #default="{ view }">
              <VaFeaturePopupLayer class="fpl-demo" :query="{
                outSpatialReference: view.spatialReference,
              }">
                aaaabbb
              </VaFeaturePopupLayer>
          </template>
        </VaViewWhen>

      </VaServerFeatureLayer>
</template>
