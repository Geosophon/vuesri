import { PropType } from 'vue'
import { LoadEvent } from './types'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { NormalObject } from '@vunk/core'
import type { WMSSublayerProperties } from '@arcgis/core/layers/support/WMSSublayer'
import type { WMSLayerProperties } from '@arcgis/core/layers/WMSLayer'

export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<WMSLayerProperties>,
    default: () => ({} as WMSLayerProperties),
  },
  url: {
    type: String,
    default: '',
  },
  sublayers: {
    type: Array as PropType<WMSSublayerProperties[]>,
  },
  customParameters: {
    type: Object as PropType<NormalObject>,
    default: () => ({}),
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}
