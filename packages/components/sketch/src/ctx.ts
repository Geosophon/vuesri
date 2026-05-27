import { UiAddPosition } from '@vuesri-core/shared/types'
import { PropType } from 'vue'
import { AvailableCreatureTool, LoadEvent } from './types'
import * as eventsCtx from './events/ctx'
import type { SketchProperties } from '@arcgis/core/widgets/Sketch'
import type SketchViewModel from '@arcgis/core/widgets/Sketch/SketchViewModel'

export const props = {
  ...eventsCtx.props,
  defaultOptions: {
    type: Object as PropType<SketchProperties>,
    default: () => ({} as SketchProperties),
  },
  availableCreatureTools: {
    type: Array as PropType<AvailableCreatureTool[]>,
    default: undefined,
  },
  position: {
    type: String as PropType<UiAddPosition>,
    default: 'top-right' as UiAddPosition,
  },
  orphan: {
    type: Boolean,
    default: false,
  },
  modelValueInitFrom: {
    type: String as PropType<'modelValue'|'layerGraphics'>,
    default: 'modelValue',
  },
  viewModelPointSymbol: {
    type: Object as PropType<SketchViewModel['pointSymbol']>,
  },
  viewModelPolygonSymbol: {
    type: Object as PropType<SketchViewModel['polygonSymbol']>,
  },
  viewModelPolylineSymbol: {
    type: Object as PropType<SketchViewModel['polylineSymbol']>,
  },
  viewModelActiveFillSymbol: {
    type: Object as PropType<SketchViewModel['activeFillSymbol']>,
  },
  visibleElements: {
    type: Object as PropType<SketchProperties['visibleElements']>,
    default: undefined,
  },
}
export const createEventsBindProps = eventsCtx.createBindProps


export const emits = {
  load: (e: LoadEvent) => e,
  ...eventsCtx.emits,
}
export const createEventsOnEmits = eventsCtx.createOnEmits
