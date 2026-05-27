import { ReturnVoid } from '@vunk/core'
import type SceneView from '@arcgis/core/views/SceneView'

export type LoadEvent = {
  view: SceneView
}

export type OnLoad = (e:LoadEvent) => ReturnVoid
