import 'vue' // for morph
import { LoadEvent } from './types'
import { _VaFeatureLayerCtx } from '@vuesri-core/components/feature-layer'
export const props = {
  ..._VaFeatureLayerCtx.props,
  url: {
    type: String,
    default: '',
    require: true,
  },
  layerId: {
    type: Number,
    default: undefined,
  },
}

export const emits = {
  ..._VaFeatureLayerCtx.emits,
  load: (e: LoadEvent) => e,
}
