import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { PropType } from 'vue'
import { LoadEvent } from './types'
import { NormalObject } from '@vunk/core'
import { onEmitsFactory } from '@vunk/core/shared/utils-vue'
import type { VectorTileLayerProperties } from '@arcgis/core/layers/VectorTileLayer'

export const props = {
  ..._VaLayerCtx.props,
  /**
   * @link https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-VectorTileLayer.html#url
   */
  defaultOptions: {
    type: Object as PropType<VectorTileLayerProperties>,
    default: () => ({}),
  },

  /**
   * @description  Style from mapbox-gl
   * @link https://docs.mapbox.com/help/glossary/style/
   */
  style: {
    type: Object as PropType<any>,
    default: undefined,
  },


  /**
   * @description
   * 自定义参数
   */
  customParameters: {
    type: Object as PropType<NormalObject>,
    default: () => ({}),
  },


  url: {
    type: String,
    default: undefined,
  },


}

export const emits = {
  load: (e: LoadEvent) => e,
}

export const createOnEmits = onEmitsFactory(emits)

