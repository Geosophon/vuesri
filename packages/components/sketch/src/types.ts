import type { UiAddPosition } from '@vuesri-core/shared/types'
import type { ReturnVoid } from '@vunk/core'
import type Sketch from '@arcgis/core/widgets/Sketch'
import type View from '@arcgis/core/views/View'

export type AvailableCreatureTool = ['point', 'polyline', 'polygon', 'rectangle', 'circle'][number]
export type LoadEvent = {
  view: View
  sketch: Sketch
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
export type  {
  UiAddPosition,
}