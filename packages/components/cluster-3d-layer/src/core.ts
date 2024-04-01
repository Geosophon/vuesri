import { FeatureLayer } from '@vuesri-core/arcgis'
import { subclass } from 'esri/core/accessorSupport/decorators'
import Field from 'esri/layers/support/Field'
import { FeatureReductionGridProperties } from './types'


@subclass('vuesri.core.Cluster3DLayer')
export class Cluster3DLayer extends FeatureLayer {

  /**
   * 二维数组
   * 集合 Grid 中的 Graphic
   */
  private featureReductionGridInfo:[][] = []

  public custormFeatureReduction: FeatureReductionGrid = new FeatureReductionGrid({
    size: [50, 50],
  })

  /**
   * 聚合要素字段
   */
  private clusterField: Field[] = [
    new Field({
      name: 'clusterCount',
      type: 'integer',
    }),
    new Field({
      name: 'clusterId',
      type: 'integer',
    }),
  ]
  constructor (options: __esri.FeatureLayerProperties) {
    super(options)
  }

  async load (signal?: AbortSignal) {

    // 添加聚合要素字段 
    this.watch('fields', (v) => {
      if (!v?.length) {
        this.fields = [...this.clusterField]
        return
      }
      const theFirstField = v[0]
      if (theFirstField === this.clusterField[0]) {
        return
      }
      this.fields.unshift(...this.clusterField)
    })

    super.load(signal)

    this.watch('source', (v) => {
      console.log(v)
    })
  
    
    // console.log(this.source)
  }
}

const testInstance = new Cluster3DLayer({})

/**
 * 要素通过屏幕 Grid 聚合
 */
export class FeatureReductionGrid {
  type = 'grid'
  size: [number, number] = [0, 0]
  constructor (opts: FeatureReductionGridProperties) {
    this.size = opts.size
  }
}
