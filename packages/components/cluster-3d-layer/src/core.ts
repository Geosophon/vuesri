import { FeatureLayer, subclass, Field, Extent, Graphic, SimpleFillSymbol, CIMSymbol, PointSymbol3D } from '@vuesri-core/arcgis'
import { Cluster3DLayerProperties, FeatureReductionGridItem, FeatureReductionGridProperties } from './types'
import { debounce } from 'lodash-es'


@subclass('vuesri.core.Cluster3DLayer')
export class Cluster3DLayer extends FeatureLayer {

  public view: __esri.SceneView

  public clusterLayer: __esri.GraphicsLayer

  /**
   * 二维数组
   * 集合 Grid 中的 Graphic
   */
  private featureReductionGridInfo:FeatureReductionGridItem[][] = []

  
  public custormFeatureReduction: FeatureReductionGrid = new FeatureReductionGrid({
    size: [2, 2],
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
  constructor (options: Cluster3DLayerProperties) {
    super(options)
    this.view = options.view as __esri.SceneView
    options.customFeatureReduction && (
      this.custormFeatureReduction = options.customFeatureReduction
    )
    this.clusterLayer = options.clusterLayer as __esri.GraphicsLayer
  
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

    const throttleRefreshGrid = debounce(this.refreshGrid, 500).bind(this)


    await this.initGrid()

    this.view.watch('extent', () => {
      throttleRefreshGrid()
    })
    
    // console.log(this.source)
  }


  /* 生成网格 */
  private async initGrid () {
    await this.view.when()
    const cols = Array.from<FeatureReductionGridItem[]>({ 
      length: this.custormFeatureReduction.size[0],
    })
    const createRows = () => Array.from<FeatureReductionGridItem>({
      length: this.custormFeatureReduction.size[1],
    }) as FeatureReductionGridItem[]

    this.featureReductionGridInfo = cols.map((_, col) => {
      return createRows().map((_, row) => {
        return this.createFeatureReductionGridItem(col, row)
      })
    })
  }

  private refreshGrid () {
    this.featureReductionGridInfo.forEach((cols, col) => {
      cols.forEach(async (gridItem, row) => {
        const newGridItem = this.createFeatureReductionGridItem(col, row)

        this.clusterLayer.remove(gridItem.graphic)

        if (newGridItem.graphic) {
          this.clusterLayer.add(newGridItem.graphic)
        }
    

        await this.applyEdits({ // 还原以前被聚合的要素
          // addFeatures: gridItem.features,
          deleteFeatures: newGridItem.features,  // 删除被聚合的要素
        })
        gridItem.features = newGridItem.features
        gridItem.extent = newGridItem.extent
        gridItem.screenPoints = newGridItem.screenPoints

        gridItem.graphic = newGridItem.graphic
        
   
        
      })
    })
  }



  private createFeatureReductionGridItem (
    col: number,
    row: number,
  ) {
    const [colCount, rowCount] = this.custormFeatureReduction.size
    const screenPoints = [
      {
        x: this.view.width / colCount * col,
        y: this.view.height / rowCount * row,
      },
      {
        x: this.view.width / colCount * (col + 1),
        y: this.view.height / rowCount * (row + 1),
      },
    ] as FeatureReductionGridItem['screenPoints']
    const extent = this.screenPointsToExtent(screenPoints)
    const features = extent ? this.collectFeaturesByExtent(extent) : []


    const graphic = features.length ? new Graphic({
      geometry: extent,
      attributes: {
        ObjectID: row * colCount + col,
        clusterCount: features.length,
        clusterId: row * colCount + col,
      },
      symbol: new SimpleFillSymbol({
        color: [0, 0, 0, 0],
        outline: {
          color: [255, 0, 0, 1],
          width: 2,
        },
      }),
      
    }) : null
    
    return {
      row,
      col,
      screenPoints,
      extent: extent,
      features,
      graphic,
    } as FeatureReductionGridItem

  }

  private screenPointsToExtent (screenPoints: FeatureReductionGridItem['screenPoints']) {
    const [leftTop, rightBottom] = screenPoints
   
    const ltPositon =  this.view.toMap(leftTop)
    const rbPostion =  this.view.toMap(rightBottom)
    if (!ltPositon || !rbPostion) {
      return
    }

    const extent = new Extent({
      xmin: ltPositon.x,
      ymax: ltPositon.y,
      xmax: rbPostion.x,
      ymin: rbPostion.y,
      spatialReference: this.view.spatialReference,
    })

    return extent
  }

  /**
   * 根据 extent 收集要素
   * @param extent 
   */
  private collectFeaturesByExtent (extent: __esri.Extent) {
    const features = this.source.toArray().filter((graphic) => {
      let geometry = graphic.geometry  as __esri.Point | __esri.Extent
      if (!geometry) {
        return
      }
      if (geometry.type !== 'point') {
        geometry = geometry.extent 
      } 

      if (extent.contains(geometry)) {
        return true
      }
    })
    return features
  }
  /* enf of 生成网格 */
  


}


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
