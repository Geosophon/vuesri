import { Extent, Polygon, union } from '@vuesri-core/arcgis'

export const isWithinScale = (
  value: number, 
  scale: {
    minScale?: number
    maxScale?: number
  },
) => {

  if (scale.maxScale && value < scale.maxScale) {
    return false
  }
  if (scale.minScale && value >= scale.minScale) {
    return false
  }
  return true
}


export function extentFromScreenPoint (
  view: __esri.MapView | __esri.SceneView,
  screenPoint: __esri.ScreenPoint,
  tolerance = 10,
) {
  // 创建10px的屏幕坐标范围
  const screenExtent = {
    xmin: screenPoint.x - tolerance,
    ymin: screenPoint.y - tolerance,
    xmax: screenPoint.x + tolerance,
    ymax: screenPoint.y + tolerance,
  }

  // 计算四个角的屏幕坐标
  const topLeft = { 
    x: screenExtent.xmin, y: screenExtent.ymin, 
  }
  const bottomRight = { 
    x: screenExtent.xmax, y: screenExtent.ymax, 
  }

  // 转换为地图坐标
  const mapTopLeft = view.toMap(topLeft)
  const mapBottomRight = view.toMap(bottomRight)

  // 创建地图坐标范围
  const mapExtent = new Extent({
    xmin: mapTopLeft.x,
    ymin: mapBottomRight.y,
    xmax: mapBottomRight.x,
    ymax: mapTopLeft.y,
    spatialReference: view.spatialReference,
  })

  return mapExtent
}

export const extentFromGraphics = (graphics: __esri.Graphic[]) => {
  if (!graphics.length) {
    throw new Error('graphics is empty')
  }
  const geometry = union(graphics.map(g => g.geometry))
  return geometry.extent
}



/**
 * 从 geometry 中获取 路径（Point[]） 数组
 * @param unknowGeometry 
 * @returns 
 */
export const pathsFromGeometry = (
  unknowGeometry: __esri.Geometry,
): __esri.Point[][] => {
  switch (unknowGeometry.type) {
    
  case 'point':
    const point = unknowGeometry as __esri.Point
    return [
      [ point ],
    ]
  case 'polyline':
    const polyline = unknowGeometry as __esri.Polyline
    return polyline.paths.map((path, i) => {
      return path.map((_, j) => {
        return polyline.getPoint(i, j)
      })
    })

  case 'polygon':
    const polygon = unknowGeometry as __esri.Polygon
    return polygon.rings.map((ring, i) => {
      return ring.map((_, j) => {
        return polygon.getPoint(i, j)
      })
    })

  case 'multipoint':
    const multipoint = unknowGeometry as __esri.Multipoint
    return [
      multipoint.points.map((_, i) => multipoint.getPoint(i)),
    ]
  
  case 'extent':
    const extent = unknowGeometry as __esri.Extent
    const extentPolygon = Polygon.fromExtent(extent) 
    return pathsFromGeometry(extentPolygon)

  case 'mesh': 
    throw new Error('mesh geometry is not supported')

  default:
    throw new Error('geometry type is not supported')

  }
}


