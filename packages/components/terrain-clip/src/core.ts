import { BaseElevationLayer, Handles, property, subclass } from '@vuesri-core/arcgis'

import { LocalElevationProperties } from './types'

export {
  LocalElevation,
}

@subclass('vuesri.core.LocalElevation')
class LocalElevation extends BaseElevationLayer {

  private handles: __esri.Handles = new Handles()

  @property()
  public geometry: __esri.Polygon | null = null
  
  constructor (opts: LocalElevationProperties) {
    super(opts)
    this.geometry = opts.geometry || null
    
    const geometryWatch = this.watch('geometry', (v) => {
      if (v){
        this.fullExtent = v.extent
      }
    }, true)

    this.handles.add(geometryWatch, 'geometry')
    
  }
  async load (signal?: AbortSignal) {

    const res = await super.load(signal)

    return res
  }

  async fetchTile (level: number, row: number, column: number, options?: __esri.BaseElevationLayerFetchTileOptions | undefined): Promise<__esri.ElevationTileData> {

    const data = await super.fetchTile(level, row, column, options)
  
    // const [ xmin,  ymin ] = this.getTileBounds(level, row, column)

    
    return data
  }

  destroy (): void {
    super.destroy()
    this.handles.removeAll()
  }
}

