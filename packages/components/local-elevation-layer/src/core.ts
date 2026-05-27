import { BaseElevationLayer, property, subclass } from '@vuesri-core/arcgis'

import { LocalElevationProperties, LocalElevationGeometryRendererProperties, LocalElevationRendererProperties} from './types'
import { debounce } from 'lodash-es'
import { extentFromGraphics, pathsFromGeometry } from '@vuesri-core/shared'
import type Polygon from '@arcgis/core/geometry/Polygon'
import type Graphic from '@arcgis/core/Graphic'
import type { ElevationTileData } from '@arcgis/core/layers/support/types'
import type { AbortOptions } from '@arcgis/core/core/promiseUtils'

export {
  LocalElevationLayer,
}

@subclass('vuesri.core.LocalElevationLayer')
class LocalElevationLayer extends BaseElevationLayer {

  @property() 
  public source: Graphic[] = []

  @property()
  public renderer: LocalElevationRenderer = new LocalElevationGeometryRenderer({})


  private elevationMap: Map<Graphic, number> = new Map()

  private initElevationMap () {
    this.elevationMap.clear()
    if (this.renderer.type === 'local-elevation-unique-value') {

      const renderer = this.renderer as LocalElevationUniqueValueRenderer
      this.source.forEach((graphic) => {
        const value = graphic.attributes[renderer.field]
        if (value === undefined || value === null) {
          this.elevationMap.set(graphic, this.renderer.defaultElevation)
          return
        }
        
        renderer.uniqueValueInfos.some((info) => {
          if (info.value === value) {
            this.elevationMap.set(graphic, info.elevation)
            return true
          }
          return false
        })
      
      })
    }
    if (this.renderer.type === 'local-elevation-geometry') {
      const renderer = this.renderer as LocalElevationGeometryRenderer
      this.source.forEach((graphic) => {
        this.elevationMap.set(graphic, renderer.expression(graphic))
      })
    }

  }
  

  constructor (opts: LocalElevationProperties) {
    super(opts)
    opts.source && (this.source = opts.source)
    opts.renderer && (this.renderer = opts.renderer)

    const sourceWatch = this.watch('source', (v) => {
      if (v?.length){
        this.fullExtent = extentFromGraphics(v)
        this.refresh()
      }
    })
    

    const rendererWatch = this.watch('renderer', (v) => {
      this.renderer = v
      this.refresh()
    })

    this.addHandles(sourceWatch)
    this.addHandles(rendererWatch)
   
  }

  async load (signal) {
    const res = await super.load(signal)
    return res
  }




  private _reshow () {
    this.visible = false
    Promise.resolve().then(() => {
      this.visible = true
    })
  }
  private reshow = debounce(this._reshow, 400)

  /**
   * [TODO] refresh
   */
  refresh () {
    this.initElevationMap()
    this.reshow()
  } 



  async fetchTile (level: number, row: number, column: number, options?: AbortOptions): Promise<ElevationTileData> {

    if (!this.source?.length) {
      return null as unknown as ElevationTileData
    }

    const [ xmin,  ymin ] = this.getTileBounds(level, row, column)
    const size = 256
    const size_1 = size + 1
    const values = new Float32Array(size_1 * size_1).fill(0.0) as unknown as number[]

    const data = {
      values: values as unknown as Float32Array,
      width: size_1,
      height: size_1,
      maxZError: -1000,
      noDataValue: options?.noDataValue,
    } as ElevationTileData

    const step = this.tileInfo?.lods[level].resolution

    if (!step) {
      return null as unknown as ElevationTileData
    }

    for (let i = 0; i < size_1; i++) {
      for (let j = 0; j < size_1; j++) {
        let flag = false
        let currentGraphic: Graphic = null as unknown as Graphic

        this.source.some((graphic) => {
          const geometry = graphic.geometry as Polygon
          if (geometry.type !== 'polygon') {
            return false
          }
          const a = geometry.rings.some((ring) =>
            this.rayCasting([
              xmin + j * step, 
              ymin + i * step,
            ], ring),
          )
          if (a) {
            flag = true
            currentGraphic = graphic
            return true
          }
        })
        
        data.values[(size - i) * size_1 + j] = flag
          ? (
            this.elevationMap.get(currentGraphic) ?? this.renderer.defaultElevation
          )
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



export class LocalElevationRenderer {
  readonly type?: 'local-elevation-unique-value' 
  | 'local-elevation-geometry' 
  defaultElevation: number = -100
  constructor (e: LocalElevationRendererProperties) {
    if (e.defaultElevation !== undefined) {
      this.defaultElevation = e.defaultElevation
    }
  }
}


/**
 * @description
 * 高程渲染器 通过graphic中的值进行渲染
 */
export class LocalElevationUniqueValueRenderer extends LocalElevationRenderer {
  // LocalElevationUniqueValueRenderer
  readonly type = 'local-elevation-unique-value'

  field = 'elevation'
  uniqueValueInfos: {
    value: string | number
    elevation: number
  }[] = []
}

export class LocalElevationGeometryRenderer extends LocalElevationRenderer {
  // LocalElevationGeometryRenderer
  readonly type = 'local-elevation-geometry'

  // minValue?: number 
  // maxValue?: number


  expression = (g: Graphic) => {
    const geo = g.geometry as Polygon
    if (geo.type !== 'polygon') {
      return this.defaultElevation
    }
    return this.getPolygonMinz(geo)
  }

  constructor (e: LocalElevationGeometryRendererProperties) {
    super(e)
    e.expression && (this.expression = e.expression)
  }

  private getPolygonMinz (polygon: Polygon)  {
    const paths = pathsFromGeometry(polygon)
    const points = paths.flat()
    // 获取points中最小的z值
    return Math.min(...points
      .map(p => p.z)
      .filter(z => typeof z === 'number'),
    )
  }

}



