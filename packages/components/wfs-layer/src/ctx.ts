import { PropType } from 'vue'
import { ClickEvent, LoadEvent, PointerMoveEvent } from './types'
// import { _VaLayerHitEventsCtx } from '@vuesri-core/components/layer-hit-events'
import { _VaFeatureLayerCtx } from '@vuesri-core/components/feature-layer'
import type WFSLayer from '@arcgis/core/layers/WFSLayer'
import type { WFSLayerProperties } from '@arcgis/core/layers/WFSLayer'
import type { WFSLayerInfo } from '@arcgis/core/layers/ogc/wfsUtils'

export const props = {
  ..._VaFeatureLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<WFSLayerProperties>,
    default: () => ({} as WFSLayerProperties),
  },
  url: {
    type: String,
  },
  namespaceUri: {
    type: String,
    default: undefined,
  },
  name: {
    type: String,
  },

  geometryType: {
    type: String as PropType<WFSLayer['geometryType']>,
  },

  wfsLayerInfo: {
    type: Object as PropType<WFSLayerInfo>,
    default: undefined,
  },
  customParameters: {
    type: Object as PropType<WFSLayer['customParameters']>,
    default: () => ({}),
  },
}

export const emits = {
  // ..._VaLayerHitEventsCtx.emits,
  load: (e: LoadEvent) => e,
  click: (e: ClickEvent) => e,
  pointerMove: (e: PointerMoveEvent) => e,
}