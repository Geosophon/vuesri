import { PropType } from 'vue'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { ClickEvent, PointerMoveEvent } from './types'
import type { SpatialReferenceProperties } from '@arcgis/core/geometry/SpatialReference'
import type { FeatureLayerProperties } from '@arcgis/core/layers/FeatureLayer'
import type Renderer from '@arcgis/core/renderers/Renderer'

export const props = {
  ..._VaLayerCtx.props,
  renderer: {
    type: Object as PropType<Renderer>,
    default: undefined,
  },
  definitionExpression: {
    type: String,
    default: '1=1',
  },
  popupEnabled: {
    type: Boolean,
    default: true,
  },
  defaultOptions: {
    type: Object as PropType<FeatureLayerProperties>,
    default: () => ({}),
  },
  spatialReference: {
    type: Object as PropType<SpatialReferenceProperties>,
    default: undefined,
  },

}

export const createBindProps = bindPropsFactory(props)


export const emits = {
  click: (e: ClickEvent) => e,
  pointerMove: (e: PointerMoveEvent) => e,
}

export const createOnEmits = onEmitsFactory(emits)

