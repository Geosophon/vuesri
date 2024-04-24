import { PropType } from 'vue'
import { LoadEvent } from './types'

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
}

export const emits = {
  load: (e: LoadEvent) => e,
}
