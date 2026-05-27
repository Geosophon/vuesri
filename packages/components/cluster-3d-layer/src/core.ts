import { subclass, Extent, Graphic, GraphicsLayer, SimpleMarkerSymbol, Point, TextSymbol } from '@vuesri-core/arcgis'
import { Cluster3DLayerProperties } from './types'
import { defaultClusterRenderer } from './const'
import type arcgisCoreGraphic from '@arcgis/core/Graphic'
import type geometryPoint from '@arcgis/core/geometry/Point'
import type geometryExtent from '@arcgis/core/geometry/Extent'
import type Polyline from '@arcgis/core/geometry/Polyline'
import type Polygon from '@arcgis/core/geometry/Polygon'
import type SceneView from '@arcgis/core/views/SceneView'
import type { LayerLayerviewCreateEvent } from '@arcgis/core/layers/Layer'
import type { ResourceHandle } from '@arcgis/core/core/Handles'

@subclass('vuesri.core.Cluster3DLayer')
export class Cluster3DLayer extends GraphicsLayer {

  protected view: SceneView | null = null

  private handles: ResourceHandle[] = []

  private gridClusters: GridCluster[] = []

  source: Graphic[] = []

  /**
   * 单个要素样式
   */
  singleSymbol?: SimpleMarkerSymbol


  /**
   * sets the size of each clusters bounds
   */
  clusterRatio: number = 75

  /**
   * the scale to stop clustering at and just display single points
   */
  clusterToScale = 5000000

  /**
   * the min amount of points required in a cluster bounds to justify creating a cluster
   */
  clusterMinCount = 2


  clusterRenderer = defaultClusterRenderer

  constructor (properties?: Cluster3DLayerProperties) {
    
    super(properties)

    const layerCreateHandle = this.on('layerview-create', (e) => {
      this.onLayerviewCreate(e)
    })
  
    this.handles.push(layerCreateHandle)

    this.source = properties?.source || []

    if (properties?.clusterRatio) {
      this.clusterRatio = properties.clusterRatio
    }

    if (properties?.clusterToScale) {
      this.clusterToScale = properties.clusterToScale
    }

    if (properties?.clusterMinCount) {
      this.clusterMinCount = properties.clusterMinCount
    }

    if (properties?.clusterRenderer) {
      this.clusterRenderer = properties.clusterRenderer
    }



 
  }
  

  private onLayerviewCreate (e: LayerLayerviewCreateEvent) {
    if (!this.view) {

      this.view = e.layerView.view as SceneView
      const stationaryWatch = this.view.watch('stationary', (v) => {
        if (v) {
          this.draw()
        }
      })
      this.handles.push(stationaryWatch)


      this.draw()

    


    }
  
  }

  public draw () {

    if (!this.view || !this.source.length || !this.view.extent) {
      return
    }

    this.clear()
 
    if (this.isClustered) {
      this.createClusterGrid()
    }


    // 遍历所有的点位，分配给不同的聚合网格
    for (const graphic of this.source) {

      const point = this.getPointFromGraphic(graphic)
      const contained = this.view.extent.expand(1.2).contains(point)

      if (!contained) {
        continue
      }

 
      if (this.isClustered) {
        // loop cluster grid to see if it should be added to one
        for (const gridCluster of this.gridClusters) {
          if (gridCluster.extent.contains(point)) {
        
            gridCluster.points.push(point)
            gridCluster.singles.push(graphic)

            // 点位平均值
            gridCluster.x =  gridCluster.points.reduce((acc, p) => acc + p.x, 0) / gridCluster.points.length

            gridCluster.y =  gridCluster.points.reduce((acc, p) => acc + p.y, 0) / gridCluster.points.length

     

            gridCluster.clusterCount++
        
          }
        }

      } else {

        // 非聚合场景直接添加 single 点位
        this.createSingle(graphic)
    
      }



    }

    if (this.isClustered) {
      for (let i = 0; i < this.gridClusters.length; i++) {
        const gridCluster = this.gridClusters[i]
        if (gridCluster.clusterCount >= this.clusterMinCount) {
      
          this.createCluster(gridCluster)
  

        } else {
      

          for (const single of gridCluster.singles) {
            this.createSingle(single)
          }
       
  
        }
      }
    
    }






  }

  private async createCluster (grid: GridCluster) {

    const cluster = new Cluster()
    const point = new Point({
      x: grid.x,
      y: grid.y,
      spatialReference: this.view?.spatialReference,
    })
    const attributes = {
      x: grid.x,
      y: grid.y,
      clusterCount: grid.clusterCount,
      isCluster: true,
      gridCluster: grid,
    }

    cluster.clusterGraphic = new Graphic({
      geometry: point,
      attributes,
    })

    cluster.textGraphic = new Graphic({
      geometry: point,
      attributes,
      symbol: new TextSymbol({
        text: grid.clusterCount.toString(),
        color: '#fff',

        font: {
          size: 12,
        },
        verticalAlignment: 'middle',
      }),
    })
    


    const cbi = await this.clusterRenderer.getClassBreakInfo(cluster.clusterGraphic)

    if (cbi) {
      cluster.clusterGraphic.symbol = cbi.symbol
    }



    this.add(cluster.clusterGraphic)
    this.add(cluster.textGraphic)
  }

  private createSingle (g: arcgisCoreGraphic) {
    this.add(g)
  }

  /**
   * 建立网格聚合
   */
  private createClusterGrid () {
    if (!this.view) {
      throw new Error('view is not defined')
    }
    const xCount = Math.round(this.view.width / this.clusterRatio)
    const yCount = Math.round(this.view.height / this.clusterRatio)

    const xw = (this.view.extent.xmax - this.view.extent.xmin) / xCount
    const yw = (this.view.extent.ymax - this.view.extent.ymin) / yCount

    this.gridClusters = []
    let gsxmin, gsxmax, gsymin, gsymax
    for  (let i = 0; i < xCount; i++) { 
      gsxmin = this.view.extent.xmin + xw * i
      gsxmax = gsxmin + xw
      for (let j = 0; j < yCount; j++) {
        gsymin = this.view.extent.ymin + yw * j
        gsymax = gsymin + yw
        const extent = new Extent({
          xmin: gsxmin,
          ymin: gsymin,
          xmax: gsxmax,
          ymax: gsymax,
          spatialReference: this.view.spatialReference,
        })
        const gridCluster = new GridCluster()
        gridCluster.extent = extent
        this.gridClusters.push(gridCluster)
      }
  
    }

  }

  private clear () {
    this.removeAll()
    // this.clusters = {}
  }

  private get isClustered () {
    if (!this.view) {
      return false
    }
   
    return this.view.scale > this.clusterToScale
  }

  private getPointFromGraphic (graphic: Graphic) {
    if (graphic.geometry.type === 'polygon') {
      return (graphic.geometry as Polygon).centroid
    }
    if (graphic.geometry.type === 'polyline') {
      return (graphic.geometry as Polyline).extent.center
    }
    return graphic.geometry as geometryPoint
  }

  dispose () {
    this.clear()
    this.handles.forEach(handle => handle.remove())
  }

  

}


class Cluster {
  clusterGraphic: Graphic
  textGraphic: Graphic
  areaGraphic: Graphic
  clusterId: number
}


class GridCluster {
  extent: geometryExtent
  clusterCount: number = 0
  points: geometryPoint[] = []

  singles: arcgisCoreGraphic[] = []
  
  
  /**
   * recalc the x and y of the cluster by averaging the points 
   */
  x: number = 0

  /**
   * recalc the x and y of the cluster by averaging the points 
   */
  y: number = 0
}


