import { Geometry } from 'esri/geometry'
import BaseElevationLayer from 'esri/layers/BaseElevationLayer'

/**
 * @description 射线法判断点是否在多边形内部
 * @param {Object} p 待判断的点，格式：{ x: X坐标, y: Y坐标 }
 * @param {Array} poly 多边形顶点，数组成员的格式同 p
 * @return {String} 点 p 和多边形 poly 的几何关系
 */
function rayCasting (p:number[], poly:number[][]) {
  const px = p[0]
  const py = p[1]
  let flag = false

  for (let i = 0, l = poly.length, j = l - 1; i < l; j = i, i++) {
    const sx = poly[i][0]
    const sy = poly[i][1]
    const tx = poly[j][0]
    const ty = poly[j][1]

    // 点与多边形顶点重合
    if ((sx === px && sy === py) || (tx === px && ty === py)) {
      return true
    }

    // 判断线段两端点是否在射线两侧
    if ((sy < py && ty >= py) || (sy >= py && ty < py)) {
      // 线段上与射线 Y 坐标相同的点的 X 坐标
      const x = sx + ((py - sy) * (tx - sx)) / (ty - sy)

      // 点在多边形的边上
      if (x === px) {
        return true
      }

      // 射线穿过多边形的边界
      if (x > px) {
        flag = !flag
      }
    }
  }

  // 射线穿过多边形边界的次数为奇数时点在多边形内
  return flag
}

export default class LocalElevation {
  constructor (geometry:Geometry, elevation = 0,view:__esri.SceneView, properties = {}) {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    return new (BaseElevationLayer.createSubclass({
      properties: {
        geometry,
        elevation,
        ...properties,
      },
      load () {
        this.fullExtent = this.geometry.extent
        this.spatialReference = view.spatialReference
        if (view.spatialReference.wkid !== 3857){
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          const tileInfo = view.map.basemap.baseLayers.getItemAt(0)?.tileInfo
          if (tileInfo){
            this.tileInfo = tileInfo
          }
        }
        
      },
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      fetchTile (level, row, col, options) {
        return new Promise((res) => {
          const [xmin, ymin] = this.getTileBounds(level, row, col)
          const size = 256
          const size_1 = size + 1
          const data = {
            values: new Float32Array(size_1 * size_1).fill(0.0),
            width: size_1,
            height: size_1,
            // maxZError:-100,
            noDataValue: options.noDataValue,
          }
          const step = this.tileInfo.lods[level].resolution
          for (let i = 0; i < size_1; i++) {
            for (let j = 0; j < size_1; j++) {
              const a = this.geometry.rings.some((ring:number[][]) =>
                rayCasting([xmin + j * step, ymin + i * step], ring),
              )

              // const a = contains(this.geometry, new Point({ x: xmin + j * step, y: ymin + i * step }))
              data.values[(size - i) * size_1 + j] = a
                ? this.elevation
                : undefined
            }
          }
          res(data)
        })
      },
    }))()
  }
}
