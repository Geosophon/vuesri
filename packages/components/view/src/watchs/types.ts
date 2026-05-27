import type Extent from '@arcgis/core/geometry/Extent'

export type MitterEvents = {
  'watch:extent': [Extent, Extent]
  'watch:scale': [number, number]
}
