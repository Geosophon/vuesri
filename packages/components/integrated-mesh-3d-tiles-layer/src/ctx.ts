import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { LoadEvent } from './types'
import { PropType } from 'vue'
export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<__esri.IntegratedMesh3DTilesLayerProperties>,
    default: () => ({} as __esri.IntegratedMesh3DTilesLayerProperties),
  },
  url: {
    type: String,
    required: true as const,
  },
  token: {
    type: String,
    default: undefined,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}