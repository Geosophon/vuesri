import { PropType } from 'vue'
import { LoadEvent } from './types'
import { NormalObject } from '@vunk/core'
import { Extent } from '@vuesri-core/arcgis'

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
    type: Object as PropType<__esri.Extent>,
    default: () => new Extent({
      xmin: -180,
      ymin: -90,
      xmax: 180,
      ymax: 90,
      spatialReference: {
        wkid: 4326,
      },
    }),
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}
