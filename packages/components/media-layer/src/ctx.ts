import { PropType } from 'vue'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { ClickEvent, LoadEvent, PointerMoveEvent } from './types'
import { onEmitsFactory } from '@vunk/core/shared/utils-vue'
// import { _VaLayerHitEventsCtx } from '@vuesri-core/components/layer-hit-events'

export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<__esri.MediaLayerProperties>,
    default: () => ({}),
  },
  source: {
    type: Object as PropType<__esri.LocalMediaElementSource>,
    required: true,
    default: () => ({}),
  },
}

export const emits = {
    // ..._VaLayerHitEventsCtx.emits
  load: (e: LoadEvent) => e,
  click: (e: ClickEvent) => e,
  pointerMove: (e: PointerMoveEvent) => e,
}

export const createOnEmits = onEmitsFactory(emits)

