import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { PropType } from 'vue'
import { LoadEvent } from './types'

export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<__esri.WMTSLayerProperties>,
    default: () => ({}),
  },
  url: {
    type: String,
    required: true,
  },
  serviceMode: {
    type: String as PropType<__esri.WMTSLayer['serviceMode']>,
    default: 'RESTful',
  },
  customParameters: {
    type: Object as PropType<__esri.WMTSLayer['customParameters']>,
    default: () => ({}),
  },

  sublayers: {
    type: Array as PropType<__esri.WMTSSublayerProperties[]>,
    default: undefined,
  },

  activeLayer: {
    type: Object as PropType<__esri.WMTSSublayerProperties>,
    default: undefined,
  },
}

export const createBindProps = bindPropsFactory(props)

export const emits = {
  load: (e: LoadEvent) => e,
}

export const createOnEmits = onEmitsFactory(emits)
