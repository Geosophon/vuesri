import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { PropType } from 'vue'
import { LoadEvent, OverwriteCapabilities } from './types'
import type { WMTSSublayerProperties } from '@arcgis/core/layers/support/WMTSSublayer'
import type WMTSLayer from '@arcgis/core/layers/WMTSLayer'
import type { WMTSLayerProperties } from '@arcgis/core/layers/WMTSLayer'

export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<WMTSLayerProperties>,
    default: () => ({}),
  },
  url: {
    type: String,
    required: true as const,
  },
  serviceMode: {
    type: String as PropType<WMTSLayer['serviceMode']>,
    default: 'RESTful',
  },
  customParameters: {
    type: Object as PropType<WMTSLayer['customParameters']>,
    default: () => ({}),
  },

  sublayers: {
    type: Array as PropType<WMTSSublayerProperties[]>,
    default: undefined,
  },

  activeLayer: {
    type: Object as PropType<WMTSSublayerProperties>,
    default: undefined,
  },

  /**
   * @description
   * 重写 Capabilities
   */
  overwriteCapabilities: {
    type: Object as PropType<OverwriteCapabilities>,
    default: undefined,
  },

  subDomains: {
    type: Array as PropType<string[]>,
    default: undefined,
  },
}

export const createBindProps = bindPropsFactory(props)

export const emits = {
  load: (e: LoadEvent) => e,
}

export const createOnEmits = onEmitsFactory(emits)
