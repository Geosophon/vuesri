<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaDerivedSceneView } from '@vuesri-core/components/derived-scene-view'

import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaViewUi } from '@vuesri-core/components/view-ui'
import { ref } from 'vue'
import { VkSwipe } from '@vunk/core/components/swipe'
import { VkSwipeItem } from '@vunk/core/components/swipe-item'
import type { SceneViewProperties } from "@arcgis/core/views/SceneView";

const viewOptions:SceneViewProperties = {
  zoom: 10,
  center: [116.46, 39.92],
}
const disabled = ref(false)
const direction = ref('horizontal')

const toggleDirection = () => {
  direction.value = direction.value === 'horizontal' ? 'vertical' : 'horizontal'
}

</script>
<template>
  <p>
    <ElButton
      @click="disabled = !disabled"
    >
      !disabled
    </ElButton>

    <ElButton
      @click="toggleDirection"
    >
      toggleDirection
    </ElButton>
  </p>

  <VkSwipe
    class="map-swipe"
    :disabled="disabled"
    :direction="direction"
  >
    <VkSwipeItem :position="'above'">
      <VaSceneView :default-options="viewOptions">
        <!-- 主视图图层 -->
        <VaTdtBasemap
          type="img_w"
          :spatial-reference="{
            wkid: 3857
          }"
        ></VaTdtBasemap>

        <!-- TestUi -->
        <div class="test-shared-ui">
          <ElButton @click="console.log('click')">
            Shared
          </ElButton>
        </div>


        <template #after>
          <!-- 辅助视图 -->
          <VkSwipeItem :position="'below'">
            <VaDerivedSceneView
              :pointer-events="'auto'"
              :synchronization="'two-way'"
            >
              <!-- 副视图图层 -->
              <VaTdtBasemap
                type="ter_w"
                :spatial-reference="{
                  wkid: 3857
                }"
              ></VaTdtBasemap>
            </VaDerivedSceneView>
          </VkSwipeItem>
        </template>
      </VaSceneView>
    </VkSwipeItem>
  </VkSwipe>
</template>
<style>
.map-swipe {
  height: 450px;
}

.map-swipe .vk-swipe-item.is-above.is-above {
  /* 重写 clip-path， 以便颗粒化控制哪些视图被 swipe */
  clip-path: initial;
  pointer-events: none;
}
.map-swipe .vk-swipe-item.is-above .esri-view-user-storage,
.map-swipe .vk-swipe-item.is-above .esri-view-root
{
  pointer-events: initial;
}
/* 颗粒化控制哪些视图被 swipe  */
.map-swipe:not(.is-disabled) .vk-swipe-item.is-above.is-horizontal .esri-view-root {
  clip-path: polygon(0 0, var(--vk-swipe-split-left) 0, var(--vk-swipe-split-left) 100%, 0 100%);
}

.map-swipe:not(.is-disabled) .vk-swipe-item.is-above.is-vertical .esri-view-root {
  clip-path: polygon(0 0, 100% 0, 100% var(--vk-swipe-split-top), 0 var(--vk-swipe-split-top));
}

.test-shared-ui {
  position: absolute;
  top: 10px;
  left: 10px;
}
</style>