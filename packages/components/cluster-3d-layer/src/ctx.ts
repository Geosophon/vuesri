import { PropType } from 'vue'
import { ClickEvent, Cluster3DLayerProperties, LoadEvent, PointerMoveEvent } from './types'
import { _VaLayerCtx } from '@vuesri-core/components/layer'

export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<Cluster3DLayerProperties>,
    default: () => ({}),
  },

  source: {
    type: Array as PropType<__esri.Graphic[]>,
    default: () => [],
  },
}

export const emits = {
  click: (e: ClickEvent) => e,
  pointerMove: (e: PointerMoveEvent) => e,
  load: (e: LoadEvent) => e,
}
