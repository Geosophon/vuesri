import { PropType } from 'vue'
import { ClickEvent, LoadEvent, PointerMoveEvent } from './types'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import type { SceneLayerProperties } from '@arcgis/core/layers/SceneLayer'

export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<SceneLayerProperties>,
    default: () => ({}),
  },
  url: {
    type: String,
    required: true,
    default: '',
  },
}

export const emits = {
  click: (e: ClickEvent) => e,
  pointerMove: (e: PointerMoveEvent) => e,
  load: (e: LoadEvent) => e,
}