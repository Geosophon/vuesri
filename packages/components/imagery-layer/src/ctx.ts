import { PropType } from 'vue'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { LoadEvent } from './types'

export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<__esri.ImageryLayerProperties>,
    default: () => ({}),
  },
  url: {
    type: String,
    default: '',
  },
  renderer: {
    type: Object as PropType<
      __esri.ClassBreaksRenderer | __esri.UniqueValueRenderer | __esri.RasterStretchRenderer | __esri.RasterShadedReliefRenderer | __esri.RasterColormapRenderer | __esri.VectorFieldRenderer | __esri.FlowRenderer
    >,
    default: undefined,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}