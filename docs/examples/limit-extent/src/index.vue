<script lang="ts">
import { props } from './ctx'
import { defineComponent, onUnmounted } from 'vue'
import { useMapView } from '@vuesri-core/shared/use'
import { sMitter } from '@vuesri-core/shared/symbol'
import { debounce } from 'lodash-es'
import { createMitterToggleHandler } from '@vuesri-core/shared/mitter'
import { __VaView } from '@vuesri-core/components/view'
import { Emitter } from 'mitt'
import type Extent from "@arcgis/core/geometry/Extent";

export default defineComponent({
  name: 'VaLimitExtent',
  props,
  setup (props) {
    const view = useMapView()
    const mitter = view[sMitter] as Emitter<__VaView.MitterEvents>
    const MitterToggleHandler = createMitterToggleHandler(mitter)

    /* limit extent */
    const goToExtent = debounce((target: Extent) => {
      if (target) view.goTo({
        target: target,
        zoom: view.zoom,
      }, { duration: 1500 })
    }, 400)
    const extentMitter = new MitterToggleHandler('watch:extent', ([v]) => {
      if (props.limitExtent) {
        let { xmax, xmin, ymax, ymin } = v
        // 储存最近的一个合法范围，当移动出extent时地图，跳回
        extentMitter.cacheData ??= props.limitExtent.clone()
        switch (true) {
        case xmin < props.limitExtent.xmin:
        case ymin < props.limitExtent.ymin:
        case xmax > props.limitExtent.xmax:
        case ymax > props.limitExtent.ymax:
          goToExtent(extentMitter.cacheData as Extent)
          break
        default: 
          extentMitter.cacheData = v.clone()
          return
        }
      }
    })
    extentMitter.add()
    onUnmounted(() => {
      extentMitter.remove()
    })
    /* limit extent end*/

    return () => null
  },
})
</script>
