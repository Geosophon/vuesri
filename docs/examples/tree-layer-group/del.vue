<script lang="ts" setup>
import { VaTreeLayerGroup, __VaTreeLayerGroup } from '@vuesri-core/components/tree-layer-group'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaSkyBasemap } from '@vuesri-core/components/sky-basemap'
import { ElTree } from 'element-plus'
import { VaTreeLayerItem } from '@vuesri-core/components/tree-layer-item'
import { VaViewUi } from '@vuesri-core/components/view-ui'

import { VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'
import { VaMapImageLayer } from '@vuesri-core/components/map-image-layer'
import { VaSublayer } from '@vuesri-core/components/sublayer'
import { lods } from '@vuesri-core/shared/config/tile-info/3857'
import { ref } from 'vue'
import type LOD from "@arcgis/core/layers/support/LOD";
import type { MapViewProperties } from "@arcgis/core/views/MapView";

interface TreeNode extends __VaTreeLayerGroup.TreeNode {
  layer?: {
    type: string,
    if?: boolean,
    url: string,
    visible?: boolean
    key?: string,
    index?: number,
  },
  children?: TreeNode[]
}
/* 
XMin: 121.73886453000011
YMin: 29.76753505000005
XMax: 122.04663644800003
YMax: 29.960934498000025
*/
const fullExtent = {
  xmin: 121.73886453000011,
  ymin: 29.76753505000005,
  xmax: 122.04663644800003,
  ymax: 29.960934498000025,
  spatialReference: {
    wkid: 4326,
  },
}
const mapViewOptions: MapViewProperties = {
  constraints: {
    lods: lods.slice(2, 19) as unknown as LOD[],
  },
  extent: fullExtent,

}
const data = [
  // {
  //   label: '河道',
  //   layer: {
  //     type: 'FeatureLayer',
  //     url: 'http://192.168.110.119:6080/arcgis/rest/services/BLYSBZ/BLYPZS/MapServer/4',
  //     if: true,
  //     visible: true,
  //   },
  // },

  // {
  //   label: '水域',
  //   layer: {
  //     type: 'FeatureLayer',
  //     url: 'http://192.168.110.119:6080/arcgis/rest/services/BLYSBZ/BLYPZS/MapServer/3',
  //     if: true,
  //     visible: true,
  //     index: 1,
  //   },
  // },

  {
    label: '林地一张图更新',
    layer: {
      url: 'http://192.168.110.119:6080/arcgis/rest/services/BLYSBZ/BLYPZS/MapServer',
      type: 'MapImageLayer',
      if: true,
      id: 6,
      visible: true,
      index: 2,
    },
  },

  {
    label: '村庄',
    layer: {
      url: 'http://192.168.110.119:6080/arcgis/rest/services/BLYSBZ/BLYPZS/MapServer/18',
      type: 'FeatureLayer',
      if: true,
      visible: true,
      index: 1,
    },
  },
]

const treeData = ref<TreeNode[]>([])

const delFirst = () => {
  treeData.value = treeData.value.slice(1)
}

const delLast = () => {
  treeData.value = treeData.value.slice(0, -1)
}
const sublayers = []
const changeIndex = () => {
  const i = treeData.value.findIndex((item, index) => {
    return item.label === '村庄'
  })
  if (i + 1) {
    const layer = treeData.value[i]?.layer as Required<
      NonNullable<TreeNode['layer']>
    > 

    layer.index = 99
    console.log(layer)
    
  }
  
}
</script>
<template>
  <VaMapView :default-options="mapViewOptions">
    <template #before>
      <ElButton @click="treeData.unshift(data[0])">add1</ElButton>
      <ElButton @click="delFirst">delF </ElButton>
      <ElButton @click="delLast">delL </ElButton>
      <ElButton @click="treeData = [...data]">xxx</ElButton>
      <ElButton @click="changeIndex">changeIndex</ElButton>
    </template>

    <VaSkyBasemap :type="'img_w'" :spatial-reference="{ wkid: 102100 }"></VaSkyBasemap>

    <VaViewUi>
      <ElTree 
        :data="treeData" 
        :render-after-expand="false"
      ></ElTree>
    </VaViewUi>

    <VaTreeLayerGroup :data="treeData">

      <VaTreeLayerItem :type="'FeatureLayer'">
        <template v-slot="{ layer }">

          <VaServerFeatureLayer :key="layer.url" :url="layer.url" :visible="layer.visible"
            :index="layer.index"
          ></VaServerFeatureLayer>

        </template>

      </VaTreeLayerItem>

      <VaTreeLayerItem :type="'MapImageLayer'">
        <template v-slot="{ layer }">
          <VaMapImageLayer 
            :key="layer.url"
            :url="layer.url" 
            :visible="layer.visible"
            :sublayers="sublayers"
            :index="layer.index"

           >
            <template #when>
              <VaSublayer :id="layer.id" :visible="true">
              </VaSublayer>
            </template>
          </VaMapImageLayer>
        </template>
      </VaTreeLayerItem>

    </VaTreeLayerGroup>
  </VaMapView>
</template>
