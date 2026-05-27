import { watchEffect } from 'vue'
import type { BlendLayer } from '@arcgis/core/layers/mixins/BlendLayer'
import type { Effect } from '@arcgis/core/layers/support/FeatureEffect'

export function useSetBlendLayerOptions (layer: BlendLayer, props: {
  effect?: Effect
  blendMode?: BlendLayer['blendMode']
}) {
  watchEffect(() => {
    if (props.effect === undefined) return
    layer.effect = props.effect
  })
  watchEffect(() => {
    if (props.blendMode === undefined) return
    layer.blendMode = props.blendMode
  })
}
