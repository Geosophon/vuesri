<script lang="ts" setup>
import { VaSceneView } from '@vuesri-core/components/scene-view'
import { VaDerivedSceneView } from '@vuesri-core/components/derived-scene-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { AnyFunc, VkAsyncTeleport, VkSwipe } from '@vunk/core'
import { useDeferred } from '@vunk/core/composables'
import { ref } from 'vue'


const otherSwipeItemDef = useDeferred<HTMLDivElement>()
const getSwipeNode: AnyFunc = (e: {
  $el: HTMLDivElement
}) => {
  if (!e?.$el) return
  const bottomItem = e.$el.querySelector('.vk-swipe-item.is-bottom') as HTMLDivElement
  if (bottomItem) {
    otherSwipeItemDef.resolve(bottomItem)
  }
}

const viewOptions:__esri.SceneViewProperties = {
  zoom: 10,
  center: [116.46, 39.92],
}
const disabled = ref(false)

</script>
<template>
  <p>
    <ElButton
      @click="disabled = !disabled"
    >
      !disabled
    </ElButton>
  </p>

  <VkSwipe
    :ref="getSwipeNode" 
    class="map-swipe"
    :disabled="disabled"
  >
    <!-- 主视图放入 top -->
    <template #top>
      <VaSceneView :default-options="viewOptions">
        <template #before>
          <!-- 副视图放入 bottom -->
          <!-- 转移副视图到  .vk-swipe-item.is-bottom -->
          <VkAsyncTeleport 
            :await="otherSwipeItemDef.promise"
            :to="otherSwipeItemDef.value"
          >
            <VaDerivedSceneView
              v-if="!disabled"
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
          </VkAsyncTeleport>
        </template>

        <!-- 主视图图层 -->
        <VaTdtBasemap
          type="img_w"
          :spatial-reference="{
            wkid: 3857
          }"
        ></VaTdtBasemap>

        <!-- TestUi -->
        <div style="position: absolute; top: 10px; left: 10px; z-index: 1000;">
          <ElButton @click="console.log('click')">
            Shared
          </ElButton>
        </div>
      </VaSceneView>
    </template>
  </VkSwipe>
</template>
<style>
.map-swipe {
  height: 450px;
}

.map-swipe .vk-swipe-item.is-top {
  /* 重写 clip-path， 以便颗粒化控制哪些视图被 swipe */
  clip-path: initial;
  pointer-events: none;
}
.map-swipe .vk-swipe-item.is-top .esri-view-user-storage,
.map-swipe .vk-swipe-item.is-top .esri-view-root
{
  pointer-events: initial;
}
/* 颗粒化控制哪些视图被 swipe  */
.map-swipe:not(.is-disabled) .vk-swipe-item.is-top .esri-view-root {
  clip-path: polygon(0 0, var(--vk-swipe-split-left) 0, var(--vk-swipe-split-left) 100%, 0 100%);
}
</style>