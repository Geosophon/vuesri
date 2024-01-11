import { PropType } from 'vue'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { ClickEvent, PointerMoveEvent } from './types'


export const props = {
  ..._VaLayerCtx.props,
  renderer: {
    type: Object as PropType<__esri.Renderer>,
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
    type: Object as PropType<__esri.FeatureLayerProperties>,
    default: () => ({}),
  },
  spatialReference: {
    type: Object as PropType<__esri.SpatialReferenceProperties>,
    default: undefined,
  },

}

export const createBindProps = bindPropsFactory(props)


export const emits = {
  click: (e: ClickEvent) => e,
  pointerMove: (e: PointerMoveEvent) => e,
}

export const createOnEmits = onEmitsFactory(emits)

