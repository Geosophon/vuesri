import { PropType } from 'vue'
import { LoadEvent } from './types'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { _VaBlendLayerCtx } from '@vuesri-core/components/blend-layer'
export const props = {
  ..._VaLayerCtx.props,
  ..._VaBlendLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<__esri.ImageryTileLayerProperties>,
    default: () => ({}),
  },
  url: {
    type: String,
    required: true,
  },
  renderer: {
    type: Object as PropType<__esri.ImageryTileMixin['renderer']>,
    default: undefined,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}