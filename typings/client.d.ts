
import { sCursor, sMitter } from '@vuesri-core/shared/symbol'
import { __VaView } from '@vuesri-core/components/view'
import { __VaFeatureLayer } from '@vuesri-core/components/feature-layer'
import { Emitter } from 'mitt'
import type { AnyFunc, NormalObject } from '@vunk/core'
import type layersLayer from '@arcgis/core/layers/Layer'
import type { LayerProperties } from '@arcgis/core/layers/Layer'
import type BaseLayerView2D from '@arcgis/core/views/2d/layers/BaseLayerView2D'
import type Geometry from '@arcgis/core/geometry/Geometry'
import type { ScaleRangeLayerProperties, ScaleRangeLayer } from '@arcgis/core/layers/mixins/ScaleRangeLayer'
import type TileInfo from '@arcgis/core/layers/support/TileInfo'
import type { LayerViewProperties } from '@arcgis/core/views/layers/LayerView'
import type viewsView from '@arcgis/core/views/View'

declare global {
  namespace VAEsri {

    interface View {
      [sMitter]: Emitter<__VaView.MitterEvents>
    }
    interface Layer {
      [sCursor]: string
    }
    interface FeatureLayer {
      [sMitter]: Emitter<__VaFeatureLayer.MitterEvents>
    }
    interface Layer {
       createSubclass: AnyFunc
    }
    /* MaskingLayerView2D */
    interface MaskingLayerView2D  {
      view: viewsView
    }
    interface MaskingLayerView2DProperties extends LayerViewProperties {
      view: viewsView,
      layer: layersLayer
    }
    interface MaskingLayerView2DConstructor extends LayerViewProperties {
      new(options: MaskingLayerView2DProperties): MaskingLayerView2D
    }
    /* MaskingLayerView2D end */

    /* MaskingLayer */
    interface MaskingLayer extends layersLayer, ScaleRangeLayer  {
      tileInfo: TileInfo
      geometry: Geometry,
      color: number[],
      distance: number
    }
    interface MaskingLayerProperties extends LayerProperties, ScaleRangeLayerProperties {
      geometry?: Geometry,
      color?: number[],
      distance?: number
    }
    interface MaskingLayerConstructor {
      new(options?: MaskingLayerProperties): MaskingLayer
    }
    /* MaskingLayer end */


    /* custom */
    interface BaseLayerView2DClassDefinition<T extends NormalObject>  {

      /* Called when the layer is added to the map. */
      attach: (this: T & BaseLayerView2D &{ layer: layersLayer } & BaseLayerView2DClassDefinition<T>) => void

      // Called to regenerate a tile.
      drawGeometry: (this: T, ctx: CanvasRenderingContext2D, bounds: number[]) => void

      // Creates the images for new tiles that don't have a texture yet, and destroys the images
      // of tiles that are not on screen anymore.
      manageTileImages: (this: T & BaseLayerView2D &{ context: CanvasRenderingContext2D, layer: layersLayer  } & BaseLayerView2DClassDefinition<T>) => void

      // Destroy the shader program, the buffers and all the tile images.
      detach: (this: T) => void


      render: (this: T & BaseLayerView2D &{ context: CanvasRenderingContext2D, layer: layersLayer } & BaseLayerView2DClassDefinition<T>,
        renderParameters: {
          context: CanvasRenderingContext2D,
          globalOpacity: number,
          pixelRatio: number,
          state: any,
          stationary: boolean
        }  
      ) => void
      // Required when using tiling; this methods is called every time that `this.tiles`
      // changes, to give the derived class a chance to perform per-tile work as needed;
      // This is where, for instance, tile data could be fetched from a server.
      tilesChanged: () => void

    }



    /* custom end */

  }

  
}


