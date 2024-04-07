import { PropType } from 'vue'
import { LocalElevationProperties, LoadEvent } from './types'
import { _VaLayerCtx } from '@vuesri-core/components/layer'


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
  geometry: {
    type: Object as PropType<__esri.Polygon>,
    default: undefined,
  },

  /**
   * @property
   * @description
   * The elevation value to use for the elevation layer.
   */
  elevation: {
    type: Number,
    default: -10,
  },
  
}

export const emits = {
  load: (e: LoadEvent) => e,
}
