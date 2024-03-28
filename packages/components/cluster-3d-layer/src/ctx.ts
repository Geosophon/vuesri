import { PropType } from 'vue'
import { _VaClientFeatureLayerCtx } from '@vuesri-core/components/client-feature-layer'
import { Cluster3DLayerProperties, LoadEvent } from './types'
import { _VaFeatureLayerCtx } from '@vuesri-core/components/feature-layer'
export const props = {
  ..._VaClientFeatureLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<Cluster3DLayerProperties>,
    default: () => ({}),
  },
}

export const emits = {
  ..._VaFeatureLayerCtx.emits,
  load: (e: LoadEvent) => e,
}
