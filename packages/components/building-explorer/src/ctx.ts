import { PropType } from 'vue'
import { LoadEvent } from './types'
import { _VaViewUiCtx } from '@vuesri-core/components/view-ui'
import type BuildingSceneLayer from '@arcgis/core/layers/BuildingSceneLayer'
import type { BuildingExplorerProperties } from '@arcgis/core/widgets/BuildingExplorer'

export const props = {
  ..._VaViewUiCtx.props,
  defaultOptions: {
    type: Object as PropType<BuildingExplorerProperties>,
    default: () => ({} as BuildingExplorerProperties),
  },
  layers: {
    type: Array as PropType<BuildingSceneLayer[]>,
    default: () => [] as BuildingSceneLayer[],
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}
