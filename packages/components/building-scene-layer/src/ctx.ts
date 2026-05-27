import { PropType } from 'vue'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { LoadEvent } from './types'
import type { BuildingSceneLayerProperties } from '@arcgis/core/layers/BuildingSceneLayer'

export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<BuildingSceneLayerProperties>,
    default: () => ({}),
  },
  url: {
    type: String,
    default: '',
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}
