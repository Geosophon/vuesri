import { PropType } from 'vue'
import { ChangeEvent, LoadEvent } from './types'
import { _VaFeatureLayerCtx } from '@vuesri-core/components/feature-layer'
import { onEmitsFactory } from '@vunk/core/shared/utils-vue'

export const props = {
  ..._VaFeatureLayerCtx.props,
  source: {
    type: [Object, Array] as PropType<__esri.Collection<__esri.Graphic>|__esri.Graphic[]>,
    required: true,
    default: () => [],
  },
  fields: {
    type: Array as PropType<__esri.FieldProperties[]>,
    required: true,
    default: () => [],
  },
  geometryType: {
    type: String as PropType<__esri.FeatureLayer['geometryType']>,
    default: 'point',
    required: true,
  },
  objectIdField: {
    type: String,
    default: 'ObjectID',
  },

  forceUpdate: {
    type: Boolean,
    default: false,
  },
}

export const emits = {
  ..._VaFeatureLayerCtx.emits,
  change: (e: ChangeEvent) => e,
  load: (e: LoadEvent) => e,
}

export const createOnEmits = onEmitsFactory(emits)
