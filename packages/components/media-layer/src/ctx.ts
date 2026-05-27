import { PropType } from 'vue'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { ClickEvent, LoadEvent, PointerMoveEvent } from './types'
import { onEmitsFactory } from '@vunk/core/shared/utils-vue'
import type LocalMediaElementSource from '@arcgis/core/layers/support/LocalMediaElementSource'
import type { MediaLayerProperties } from '@arcgis/core/layers/MediaLayer'

// import { _VaLayerHitEventsCtx } from '@vuesri-core/components/layer-hit-events'

export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<MediaLayerProperties>,
    default: () => ({}),
  },
  source: {
    type: Object as PropType<LocalMediaElementSource>,
    required: true,
    default: () => ({}),
  },

  /* 尝试次数 */
  retryTimes: {
    type: Number,
    default: 5,
  },
  /**
     * @description: 重试间隔时间
     */
  retryInterval: {
    type: Number,
    default: 1000,
  },
    
}

export const emits = {
  // ..._VaLayerHitEventsCtx.emits
  load: (e: LoadEvent) => e,
  click: (e: ClickEvent) => e,
  pointerMove: (e: PointerMoveEvent) => e,
}

export const createOnEmits = onEmitsFactory(emits)

