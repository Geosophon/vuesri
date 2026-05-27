import { PropType } from 'vue'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { LoadEvent } from './types'
import type FlowRenderer from '@arcgis/core/renderers/FlowRenderer'
import type VectorFieldRenderer from '@arcgis/core/renderers/VectorFieldRenderer'
import type RasterColormapRenderer from '@arcgis/core/renderers/RasterColormapRenderer'
import type RasterShadedReliefRenderer from '@arcgis/core/renderers/RasterShadedReliefRenderer'
import type RasterStretchRenderer from '@arcgis/core/renderers/RasterStretchRenderer'
import type UniqueValueRenderer from '@arcgis/core/renderers/UniqueValueRenderer'
import type ClassBreaksRenderer from '@arcgis/core/renderers/ClassBreaksRenderer'
import type { ImageryLayerProperties } from '@arcgis/core/layers/ImageryLayer'

export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<ImageryLayerProperties>,
    default: () => ({}),
  },
  url: {
    type: String,
    default: '',
  },
  renderer: {
    type: Object as PropType<
      ClassBreaksRenderer | UniqueValueRenderer | RasterStretchRenderer | RasterShadedReliefRenderer | RasterColormapRenderer | VectorFieldRenderer | FlowRenderer
    >,
    default: undefined,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}