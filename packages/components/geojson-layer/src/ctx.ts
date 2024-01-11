import { PropType } from 'vue'
import { ClickEvent, LoadEvent, PointerMoveEvent } from './types'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { _VaLayerHitEventsCtx } from '@vuesri-core/components/layer-hit-events'
export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<__esri.GeoJSONLayerProperties>,
    default: () => ({}),
  },
  url: {
    type: String,
    default: '',
    required: true,
  },
  geometryType: {
    type: String as PropType<'point' | 'polygon' | 'polyline' | 'multipoint'>,
    required: true,
    default: '',
  },
  definitionExpression: {
    type: String,
    default: '1=1',
  },
  renderer: {
    type: Object as PropType<__esri.Renderer>,
    default: undefined,
  },
}

export const emits = {
  // ..._VaLayerHitEventsCtx.emits,
  load: (e: LoadEvent) => e,
  click: (e: ClickEvent) => e,
  pointerMove: (e: PointerMoveEvent) => e,
}

