<script lang="ts" setup>
import { VaTreeLayerGroup, __VaTreeLayerGroup } from '@vuesri-core/components/tree-layer-group'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaSkyBasemap } from '@vuesri-core/components/sky-basemap'
import { ElTree } from 'element-plus'
import { VaTreeLayerItem } from '@vuesri-core/components/tree-layer-item'
import { VaViewUi } from '@vuesri-core/components/view-ui'
import { VaMapImageLayer } from '@vuesri-core/components/map-image-layer'
import { VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'
import { VaTileLayer } from '@vuesri-core/components/tile-layer'
import { lods } from '@vuesri-core/shared/config/tile-info/3857'
import { ref } from 'vue'
import type LOD from "@arcgis/core/layers/support/LOD";

interface TreeNode extends __VaTreeLayerGroup.TreeNode {
  layer?: {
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
    label: '我的图层',
    children: [
      {
        label: 'xx',
        children: [
          {
            label: '河流',
            layer: {
              type: 'MapImageLayer',
              url: 'http://116.63.63.191:6080/arcgis/rest/services/test_server/test_polygon1/MapServer',

            },
          },

          {
            label: '美洲',
            layer: {
              type: 'FeatureLayer',
              url: 'https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/US_National_Parks_Annual_Visitation/FeatureServer/0',
            },
          },
        ],
      },
      {
        label: '点位',
        layer: {
          type: 'FeatureLayer',
          url: 'http://116.63.63.191:6080/arcgis/rest/services/test_server/test_point2/MapServer',
        },
      },
    ],

  },
  {
    label: '宁波',
    layer: {
      type: 'TileLayer',
      url: 'http://116.63.63.191:6080/arcgis/rest/services/SBWB/NB_DT3857/MapServer',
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
    <VaSkyBasemap :type="'img_w'" :spatial-reference="{ wkid: 102100 }"></VaSkyBasemap>
    <VaViewUi>
      <ElTree :data="treeData" show-checkbox @check-change="checkChange" :render-after-expand="false"></ElTree>
    </VaViewUi>

    <VaTreeLayerGroup :data="treeData">

      <VaTreeLayerItem :type="'MapImageLayer'">
        <template v-slot="{ layer }">
          <VaMapImageLayer :url="layer.url" :visible="layer.visible" v-if="layer.if"></VaMapImageLayer>
        </template>
      </VaTreeLayerItem>

      <VaTreeLayerItem :type="'FeatureLayer'">
        <template v-slot="{ layer }">
          <VaServerFeatureLayer :url="layer.url" :visible="layer.visible" v-if="layer.if"></VaServerFeatureLayer>
        </template>
      </VaTreeLayerItem>

      <VaTreeLayerItem :type="'TileLayer'">
        <template v-slot="{ layer }">
          <VaTileLayer :url="layer.url" :visible="layer.visible" v-if="layer.if"></VaTileLayer>
        </template>
      </VaTreeLayerItem>

    </VaTreeLayerGroup>
  </VaMapView>
</template>
