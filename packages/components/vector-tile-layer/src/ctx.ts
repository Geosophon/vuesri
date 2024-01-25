import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { PropType } from 'vue'
export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<__esri.VectorTileLayerProperties>,
    default: () => ({}),
  },

  style: {
    type: Object as PropType<any>,
    default: () => ({}),
  },

}

export const emits = {
}