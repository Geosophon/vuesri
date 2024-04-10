import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { PropType } from 'vue'
import { LoadEvent } from './types'
export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<__esri.ElevationLayerProperties>,
    default: () => ({}),
  },
  url: {
    type: String,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}