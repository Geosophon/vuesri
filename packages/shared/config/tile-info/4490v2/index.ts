import { TileInfo } from '@vuesri-core/arcgis'
import { lods as lods4490 } from '@vuesri-core/shared/config/tile-info/4490'

export const lods = lods4490.map(item => {
  return {
    ...item,
    resolution: item.resolution / 4,
  }
})

export const origin = {
  x: -180,
  y: 90,
}
export const levelToScale = lods.reduce((a, c) => (a[c.level] = c.scale, a), {} as Record<string, number>)

export const fullExtent = {
  xmin: -180,
  ymin: -90,
  xmax: 180,
  ymax: 90,
}


export const tileInfo = new TileInfo({
  size: [256 * 4, 256 * 4],
  origin,
  lods,
})
