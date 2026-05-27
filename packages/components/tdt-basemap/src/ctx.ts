import { levelToScale } from '@vuesri-core/shared/config/tile-info/4490'
import { PropType } from 'vue'
import { LoadEvent } from './types'
import type { WebTileLayerProperties } from '@arcgis/core/layers/WebTileLayer'
import type { SpatialReferenceProperties } from '@arcgis/core/geometry/SpatialReference'

export const props = {
  
  spatialReference: {
    type: Object as PropType<SpatialReferenceProperties>,
    default: () => ({ wkid: 4326 }),
  },
  type: {
    type: String as PropType<'img_c' | 'vec_c' | 'ter_c' | 'img_w' | 'vec_w' | 'ter_w'>,
    default: 'img_c',
  },
  orphan: {
    type: Boolean,
    default: false,
  },
  anno: {
    type: Boolean,
    default: true,
  },
  thumbnailUrl: {
    type: String,
    default: '',
  },
  minScale: {
    type: Number,
    default: levelToScale[1],
  },
  maxScale: {
    type: Number,
    default: levelToScale[18],
  },
  token: {
    type: String,
    default: undefined,
  },
  webTileLayerOptions: {
    type: Object as PropType<WebTileLayerProperties>,
    default: () => ({} as WebTileLayerProperties),
  },

  /**
   * @description
   * if true, 组件卸载时底图不会还原
   */
  keepAlive: {
    type: Boolean,
    default: false,
  },

  baseUrlTemplate: {
    type: String,
    default: 'https://{subDomain}.tianditu.gov.cn',
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}