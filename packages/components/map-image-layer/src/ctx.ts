import { PropType } from 'vue'
import { LoadEvent } from './types'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
export const props = {
  ..._VaLayerCtx.props,
  url: {
    type: String,
    default: '',
  },
  defaultOptions: {
    type: Object as PropType<__esri.ImageryLayerProperties>,
    default: () => ({}),
  },
  sublayers: {
    type: Array as PropType<__esri.SublayerProperties[]>,
    default: undefined,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}