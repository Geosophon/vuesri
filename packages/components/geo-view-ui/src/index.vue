<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, onUnmounted, ref, shallowRef, watch } from 'vue'
import { VaViewUi } from '@vuesri-core/components/view-ui'
import { useView } from '@vuesri-core/shared/use'
import { sMitter } from '@vuesri-core/shared/symbol'
import { createMitterToggleHandler } from '@vuesri-core/shared/mitter'
import type { ScreenPoint } from '@arcgis/core/core/types'
import type Point from '@arcgis/core/geometry/Point'
import type Polyline from '@arcgis/core/geometry/Polyline'
import type Polygon from '@arcgis/core/geometry/Polygon'
import type Multipoint from '@arcgis/core/geometry/Multipoint'
import type Mesh from '@arcgis/core/geometry/Mesh'
import type Extent from '@arcgis/core/geometry/Extent'
import type Geometry from '@arcgis/core/geometry/Geometry'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'

export default defineComponent({
  name: 'VaGeoViewUi',
  components: {
    VaViewUi,
  },
  props,
  emits,
  setup (props) {
    const view = useView() as (MapView | SceneView)
    const mitter = view[sMitter]
    const MitterToggleHandler = createMitterToggleHandler(mitter)
    /* data init */
    const centerActions: Record<Geometry['type'], (g: Geometry) => Point> = {
      point (geo: Point)  {
        return geo
      },
      extent (geo: Extent) {
        return geo.center
      },
      mesh (geo: Mesh) {
        return geo.extent.center
      },
      multipoint (geo: Multipoint) {
        return geo.extent.center
      },
      polygon (geo: Polygon) {
        return geo.extent.center
      },
      polyline (geo: Polyline) {
        return geo.extent.center
      },
    } 
    const center = computed<Point|undefined>(() => {
      return props.geometry?.type && centerActions[props.geometry.type](props.geometry)
    })
    /* data init end */

    /* ScreenPoint end */
    const _visiable = ref(true)
    const screenPoint = shallowRef<ScreenPoint>()
    const setScreenPoint = () => {
      let p: ScreenPoint = center.value ? view.toScreen(center.value) :  {
        x: 0,
        y: 0,
      }
      screenPoint.value = p
    }
    setScreenPoint()
    /* ScreenPoint  end */

    /* watch extent */
    const wathExtent = new MitterToggleHandler('watch:extent', ([v]) => {
      if (!props.visible) return
      if (!center.value) return
      if (!props.outContainsShow) { // 如果不需要在容器外显示
        if (!v.contains(center.value)) { 
          return _visiable.value = false
        }
      }
      setScreenPoint()
      _visiable.value = true
    })
    wathExtent.add()
    onUnmounted(() => {
      wathExtent.remove()
    })
    watch(() => center.value, () => {
      setScreenPoint()
    })
    /* watch extent end */

    // 如果外层传 true 则根据 _visiable ， 如果外层传 false 则是 false
    const visible = computed(() => props.visible ? _visiable.value : false)

    
    return {
      screenPoint,
      visible,

      // out
      setScreenPoint,
    }
  },
})
</script>
<template>
  <VaViewUi 
    v-show="visible" 
    class="va-geo-view-ui" 
    :style="{
      left: screenPoint?.x + 'px',
      top: screenPoint?.y + 'px'
    }"
    :position="position"
    :orphan="orphan"
  >
    <slot></slot>
  </VaViewUi>
</template>
<style>
.va-geo-view-ui{
  transform: translateZ(0);
}
</style>