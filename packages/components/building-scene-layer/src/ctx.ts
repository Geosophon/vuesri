import { PropType } from 'vue'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { LoadEvent } from './types'
export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<__esri.BuildingSceneLayerProperties>,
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
