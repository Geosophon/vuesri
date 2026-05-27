import { Extent, Polygon, union } from '@vuesri-core/arcgis'
import type geometryExtent from '@arcgis/core/geometry/Extent'
import type Multipoint from '@arcgis/core/geometry/Multipoint'
import type geometryPolygon from '@arcgis/core/geometry/Polygon'
import type Polyline from '@arcgis/core/geometry/Polyline'
import type Point from '@arcgis/core/geometry/Point'
import type Geometry from '@arcgis/core/geometry/Geometry'
import type Graphic from '@arcgis/core/Graphic'
import type { ScreenPoint } from '@arcgis/core/core/types'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'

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
  view: MapView | SceneView,
  screenPoint: ScreenPoint,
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

export const extentFromGraphics = (graphics: Graphic[]) => {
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
  unknowGeometry: Geometry,
): Point[][] => {
  switch (unknowGeometry.type) {
    
  case 'point':
    const point = unknowGeometry as Point
    return [
      [ point ],
    ]
  case 'polyline':
    const polyline = unknowGeometry as Polyline
    return polyline.paths.map((path, i) => {
      return path.map((_, j) => {
        return polyline.getPoint(i, j)
      })
    })

  case 'polygon':
    const polygon = unknowGeometry as geometryPolygon
    return polygon.rings.map((ring, i) => {
      return ring.map((_, j) => {
        return polygon.getPoint(i, j)
      })
    })

  case 'multipoint':
    const multipoint = unknowGeometry as Multipoint
    return [
      multipoint.points.map((_, i) => multipoint.getPoint(i)),
    ]
  
  case 'extent':
    const extent = unknowGeometry as geometryExtent
    const extentPolygon = Polygon.fromExtent(extent) 
    return pathsFromGeometry(extentPolygon)

  case 'mesh': 
    throw new Error('mesh geometry is not supported')

  default:
    throw new Error('geometry type is not supported')

  }
}


