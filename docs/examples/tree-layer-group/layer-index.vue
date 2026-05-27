<script lang="ts" setup>
import { VaTreeLayerGroup, __VaTreeLayerGroup } from '@vuesri-core/components/tree-layer-group'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaSkyBasemap } from '@vuesri-core/components/sky-basemap'
import { ElInputNumber, ElTree } from 'element-plus'
import { VaTreeLayerItem } from '@vuesri-core/components/tree-layer-item'
import { VaViewUi } from '@vuesri-core/components/view-ui'
import { VaMapImageLayer } from '@vuesri-core/components/map-image-layer'
import { VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'
import { VaTileLayer } from '@vuesri-core/components/tile-layer'
import { lods } from '@vuesri-core/shared/config/tile-info/3857'
import { ref } from 'vue'
import { VaSketch } from '@vuesri-core/components/sketch'
import { VaGraphicsLayer } from '@vuesri-core/components/graphics-layer'
import type LOD from "@arcgis/core/layers/support/LOD";

interface TreeNode extends __VaTreeLayerGroup.TreeNode {
  layer: {
    index: number,
    type: string,
    if?: boolean,
    url: string,
    visible?: boolean
  },
  children?: TreeNode[]
}
const mapViewOptions = {
  constraints: {
    lods: lods.slice(2, 19) as unknown as LOD[],
  },
}

const treeData = ref<TreeNode[]>([
  {
    label: '美洲',
    layer: {
      index: 2,
      type: 'FeatureLayer',
      url: 'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0',
    },
  },
])

const checkChange = (data: TreeNode, checked: boolean) => {
  if (data.layer) {
    data.layer.if = true
    data.layer.visible = checked
  }
}

</script>
<template>
  <VaMapView :default-options="mapViewOptions">
    <template #before>
      <p>
        <ElInputNumber
          v-model:model-value="treeData[0].layer.index"
        ></ElInputNumber>
      </p>
    </template>
    

    
    <VaSkyBasemap 
      
      :type="'img_w'" 
      :spatial-reference="{ wkid: 102100 }"
    ></VaSkyBasemap>
    <VaGraphicsLayer :index="99">
      <VaSketch></VaSketch>
    </VaGraphicsLayer>

    <VaViewUi>
      <ElTree 
        :data="treeData" 
        show-checkbox 
        @check-change="checkChange" 
        :render-after-expand="false"
      ></ElTree>
    </VaViewUi>

    <VaTreeLayerGroup :data="treeData">

      <VaTreeLayerItem :type="'FeatureLayer'">
        <template v-slot="{ layer }">
          <VaServerFeatureLayer 
            :index="layer.index"
            :url="layer.url" 
            v-if="layer.visible" 
          ></VaServerFeatureLayer>
        </template>
      </VaTreeLayerItem>



    </VaTreeLayerGroup>

  </VaMapView>
</template>
