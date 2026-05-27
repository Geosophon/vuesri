import type SketchViewModel from '@arcgis/core/widgets/Sketch/SketchViewModel'
import type GraphicsLayer from '@arcgis/core/layers/GraphicsLayer'
import type View from '@arcgis/core/views/View'

export interface LoadEvent {
  view: View
  layer: GraphicsLayer
  sketchViewModel: SketchViewModel
}

