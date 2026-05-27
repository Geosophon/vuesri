import { PropType } from 'vue'
import { LoadEvent } from './types'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import type Renderer from '@arcgis/core/renderers/Renderer'
import type { SublayerProperties } from '@arcgis/core/layers/support/Sublayer'

export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<SublayerProperties>,
    default: () => ({}),
  },
  id: {
    type: Number,
    default: 0,
  },
  renderer: {
    type: Object as PropType<Renderer>,
    default: undefined,
  },
  definitionExpression: {
    type: String,
    default: '1=1',
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}