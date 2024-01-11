import { PropType } from 'vue'
import { _VaFeatureLayerCtx }  from '@vuesri-core/components/feature-layer'
import { _VaClientFeatureLayerCtx } from '@vuesri-core/components/client-feature-layer'
export const props = {
  ..._VaFeatureLayerCtx.props,
  query: {
    type: Object as PropType<__esri.QueryProperties>,
    default: undefined,
  },
}

export const emits = {
  ..._VaClientFeatureLayerCtx.emits,
}
