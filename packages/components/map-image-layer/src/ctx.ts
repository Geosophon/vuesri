import { PropType } from 'vue'
import { LoadEvent } from './types'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import type { SublayerProperties } from '@arcgis/core/layers/support/Sublayer'
import type { ImageryLayerProperties } from '@arcgis/core/layers/ImageryLayer'

export const props = {
  ..._VaLayerCtx.props,
  url: {
    type: String,
    default: '',
  },
  defaultOptions: {
    type: Object as PropType<ImageryLayerProperties>,
    default: () => ({}),
  },
  sublayers: {
    type: Array as PropType<SublayerProperties[]>,
    default: undefined,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}