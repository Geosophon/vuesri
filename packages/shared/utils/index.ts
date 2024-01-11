import { Extent } from '@vuesri-core/arcgis'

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


export function extentFormScreenPoint (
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

