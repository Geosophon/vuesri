import { PropType } from 'vue'
import { LocalElevationProperties, LoadEvent } from './types'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import type { LocalElevationRenderer } from './core'
import type Graphic from '@arcgis/core/Graphic'

export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<LocalElevationProperties>,
    default: () => ({}),
  },
  /**
   * @property
   * @description
   * The geometry to use for the elevation layer.
   */
  source: {
    type: Array as PropType<Graphic[]>,
    default: () => [],
  },

  /**
   * @property
   * @description
   * 定义如何渲染高程
   */
  renderer: {
    type: Object as PropType<LocalElevationRenderer>,
    default: undefined,
  },
  
}

export const emits = {
  load: (e: LoadEvent) => e,
}
