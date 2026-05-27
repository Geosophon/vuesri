import { PropType } from 'vue'
import { ClickEvent, LoadEvent, PointerMoveEvent } from './types'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import type Renderer from '@arcgis/core/renderers/Renderer'
import type { GeoJSONLayerProperties } from '@arcgis/core/layers/GeoJSONLayer'

export const props = {
  ..._VaLayerCtx.props,
  
  /**
   * @link
   * https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-GeoJSONLayer.html#constructors-summary
   * @description
   * GeoJSONLayer Constructor
   */
  defaultOptions: {
    type: Object as PropType<GeoJSONLayerProperties>,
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
    type: Object as PropType<Renderer>,
    default: undefined,
  },
}

export const emits = {
  // ..._VaLayerHitEventsCtx.emits,
  load: (e: LoadEvent) => e,
  click: (e: ClickEvent) => e,
  pointerMove: (e: PointerMoveEvent) => e,
}

