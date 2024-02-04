import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { PropType } from 'vue'
import { LoadEvent } from './types'
export const props = {
  ..._VaLayerCtx.props,
  /**
   * @link https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-VectorTileLayer.html#url
   */
  defaultOptions: {
    type: Object as PropType<__esri.VectorTileLayerProperties>,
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

}

export const emits = {
  load: (e: LoadEvent) => e,
}
