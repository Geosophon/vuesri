import { inject } from 'vue'
import type SceneView from '@arcgis/core/views/SceneView'

export function useSceneView () {
  const view = inject<SceneView>('vaSceneView')
  if (!view) {
    throw new Error('The component which use useSceneView() must be in <VaSceneView>')
  }
  return view
}
