import { NonVoidable } from '@vunk/shared'
import type NavigationToggleViewModel from '@arcgis/core/widgets/NavigationToggle/NavigationToggleViewModel'
import type NavigationToggle from '@arcgis/core/widgets/NavigationToggle'
import type SceneView from '@arcgis/core/views/SceneView'

export interface LoadEvent {
  view: SceneView,
  navigationToggle: NavigationToggle
}


export type NavigationMode = NonVoidable<
  NavigationToggleViewModel['navigationMode']
>
