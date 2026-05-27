import { PropType } from 'vue'
import { LoadEvent, RequestTileResponse } from './types'
import { NormalObject } from '@vunk/core'
import { Extent } from '@vuesri-core/arcgis'
import { _VaMediaLayerCtx } from '@vuesri-core/components/media-layer'
import type geometryExtent from '@arcgis/core/geometry/Extent'

const fullExtent = new Extent({
  xmin: -180,
  ymin: -90,
  xmax: 180,
  ymax: 90,
  spatialReference: {
    wkid: 4326,
  },
})

export const props = {
  /**
   * @description
   * 获取媒体资源的 URL 地址
   */
  url: {
    type: String,
    required: true as const,
  },


  /**
   * @description
   * 图层名称
   */
  layerName: {
    type: String,
    required: true as const,
  },

  /**
   * @description
   * fetch 请求头
   */
  headers: {
    type: Object as PropType<NormalObject>,
    default: () => ({}),
  },

  /**
   *  @description
   * 自定义参数
   */
  customParameters: {
    type: Object as PropType<NormalObject>,
    default: () => ({}),
  },

  /**
   * @description
   * fullextent
   */
  fullExtent: {
    type: Object as PropType<geometryExtent>,
    default: () => fullExtent,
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

  /**
   * show geoslot 
   */
  showGeoSlot: {
    type: Boolean,
    default: false,
  },

}

export const emits = {

  ..._VaMediaLayerCtx.emits,
  
  load: (e: LoadEvent) => e,
  request: (e: RequestTileResponse) => e,
}

