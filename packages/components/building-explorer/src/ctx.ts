import { PropType } from 'vue'
import { LoadEvent } from './types'
import { _VaViewUiCtx } from '@vuesri-core/components/view-ui'
export const props = {
  ..._VaViewUiCtx.props,
  defaultOptions: {
    type: Object as PropType<__esri.BuildingExplorerProperties>,
    default: () => ({} as __esri.BuildingExplorerProperties),
  },
  layers: {
    type: Array as PropType<__esri.BuildingSceneLayer[]>,
    default: () => [] as __esri.BuildingSceneLayer[],
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}
