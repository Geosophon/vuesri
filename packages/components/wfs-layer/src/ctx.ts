import { PropType } from 'vue'
import { ClickEvent, LoadEvent, PointerMoveEvent } from './types'
// import { _VaLayerHitEventsCtx } from '@vuesri-core/components/layer-hit-events'
import { _VaFeatureLayerCtx } from '@vuesri-core/components/feature-layer'
export const props = {
  ..._VaFeatureLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<__esri.WFSLayerProperties>,
    default: () => ({} as __esri.WFSLayerProperties),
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
    type: String as PropType<__esri.WFSLayer['geometryType']>,
  },

  wfsLayerInfo: {
    type: Object as PropType<__esri.WFSLayerInfo>,
    default: undefined,
  },
  customParameters: {
    type: Object as PropType<__esri.WFSLayer['customParameters']>,
    default: () => ({}),
  },
}

export const emits = {
  // ..._VaLayerHitEventsCtx.emits,
  load: (e: LoadEvent) => e,
  click: (e: ClickEvent) => e,
  pointerMove: (e: PointerMoveEvent) => e,
}