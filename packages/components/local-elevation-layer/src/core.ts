import { BaseElevationLayer, property, subclass } from '@vuesri-core/arcgis'

import { LocalElevationProperties } from './types'
import { debounce } from 'lodash-es'

export {
  LocalElevationLayer,
}

@subclass('vuesri.core.LocalElevationLayer')
class LocalElevationLayer extends BaseElevationLayer {

  @property()
  public elevation: number = -100

  @property()
  public geometry: __esri.Polygon | null = null
  
  constructor (opts: LocalElevationProperties) {
    super(opts)
    this.geometry = opts.geometry || null
    opts.elevation && (this.elevation = opts.elevation)

    
    const geometryWatch = this.watch('geometry', (v) => {
      if (v){
        this.fullExtent = v.extent
        this.refresh()
      }
    })

    const elevationWatch = this.watch('elevation', (v) => {
      this.elevation = v
      this.refresh()
    })

    this.addHandles(geometryWatch)
    this.addHandles(elevationWatch)
   
  }

  async load (signal?: AbortSignal) {
    const res = await super.load(signal)
    return res
  }



  private reshow () {
    this.visible = false
    Promise.resolve().then(() => {
      this.visible = true
    })
  }

  /**
   * [TODO] refresh
   */
  refresh = debounce(this.reshow, 400).bind(this)



  async fetchTile (level: number, row: number, column: number, options?: __esri.BaseElevationLayerFetchTileOptions): Promise<__esri.ElevationTileData> {

    if (!this.geometry) {
      return null as unknown as __esri.ElevationTileData
    }

    const [ xmin,  ymin ] = this.getTileBounds(level, row, column)
    const size = 256
    const size_1 = size + 1
    const values = new Float32Array(size_1 * size_1).fill(0.0) as unknown as number[]

    const data = {
      values,
      width: size_1,
      height: size_1,
      maxZError: -1000,
      noDataValue: options?.noDataValue,
    } as __esri.ElevationTileData

    const step = this.tileInfo?.lods[level].resolution

    if (!step) {
      return null as unknown as __esri.ElevationTileData
    }

    for (let i = 0; i < size_1; i++) {
      for (let j = 0; j < size_1; j++) {
        const a = this.geometry?.rings.some((ring) =>
          this.rayCasting([xmin + j * step, ymin + i * step], ring),
        )
        data.values[(size - i) * size_1 + j] = a
          ? this.elevation
          : undefined as unknown as number
      }
    }
    return data

  }

  


  /**
 * @description 射线法判断点是否在多边形内部
 * @param {Object} p 待判断的点，格式：{ x: X坐标, y: Y坐标 }
 * @param {Array} poly 多边形顶点，数组成员的格式同 p
 * @return {String} 点 p 和多边形 poly 的几何关系
 */
  rayCasting (p: number[], poly: number[][]): boolean {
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
}

