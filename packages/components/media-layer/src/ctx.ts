import { PropType } from 'vue'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { LoadEvent } from './types'
export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<__esri.MediaLayerProperties>,
    default: () => ({}),
  },
  source: {
    type: Object as PropType<__esri.LocalMediaElementSource>,
    required: true,
    default: () => ({}),
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}