import { PropType } from 'vue'
import { LoadEvent } from './types'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { NormalObject } from '@vunk/core'
export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<__esri.WMSLayerProperties>,
    default: () => ({} as __esri.WMSLayerProperties),
  },
  url: {
    type: String,
    default: '',
  },
  sublayers: {
    type: Array as PropType<__esri.WMSSublayerProperties[]>,
  },
  customParameters: {
    type: Object as PropType<NormalObject>,
    default: () => ({}),
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}
