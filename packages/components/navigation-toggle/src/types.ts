import { NonVoidable } from '@vunk/shared'

export interface LoadEvent {
  view: __esri.SceneView,
  navigationToggle: __esri.NavigationToggle
}


export type NavigationMode = NonVoidable<
  __esri.NavigationToggleViewModel['navigationMode']
>
