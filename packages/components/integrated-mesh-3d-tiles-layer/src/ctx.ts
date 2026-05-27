import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { LoadEvent } from './types'
import { PropType } from 'vue'
import type { IntegratedMesh3DTilesLayerProperties } from '@arcgis/core/layers/IntegratedMesh3DTilesLayer'

export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<IntegratedMesh3DTilesLayerProperties>,
    default: () => ({} as IntegratedMesh3DTilesLayerProperties),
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