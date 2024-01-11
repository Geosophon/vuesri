import { watchEffect } from 'vue'

export function useSetBlendLayerOptions (layer: __esri.BlendLayer, props: {
  effect?: __esri.Effect
  blendMode?: __esri.BlendLayer['blendMode']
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
