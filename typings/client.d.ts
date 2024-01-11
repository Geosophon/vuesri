
import { sCursor, sMitter } from '@vuesri-core/shared/symbol'
import { __VaView } from '@vuesri-core/components/view'
import { __VaFeatureLayer } from '@vuesri-core/components/feature-layer'
import { Emitter } from 'mitt'
import type { AnyFunc, NormalObject } from '@vunk/core'

declare global {
  namespace __esri {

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
      view: __esri.View
    }
    interface MaskingLayerView2DProperties extends __esri.LayerViewProperties {
      view: __esri.View,
      layer: __esri.Layer
    }
    interface MaskingLayerView2DConstructor extends __esri.LayerViewProperties {
      new(options: MaskingLayerView2DProperties): MaskingLayerView2D
    }
    /* MaskingLayerView2D end */

    /* MaskingLayer */
    interface MaskingLayer extends __esri.Layer, __esri.ScaleRangeLayer  {
      tileInfo: __esri.TileInfo
      geometry: __esri.Geometry,
      color: number[],
      distance: number
    }
    interface MaskingLayerProperties extends __esri.LayerProperties, __esri.ScaleRangeLayerProperties {
      geometry?: __esri.Geometry,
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
      attach: (this: T & __esri.BaseLayerView2D &{ layer: __esri.Layer } & BaseLayerView2DClassDefinition<T>) => void

      // Called to regenerate a tile.
      drawGeometry: (this: T, ctx: CanvasRenderingContext2D, bounds: number[]) => void

      // Creates the images for new tiles that don't have a texture yet, and destroys the images
      // of tiles that are not on screen anymore.
      manageTileImages: (this: T & __esri.BaseLayerView2D &{ context: CanvasRenderingContext2D, layer: __esri.Layer  } & BaseLayerView2DClassDefinition<T>) => void

      // Destroy the shader program, the buffers and all the tile images.
      detach: (this: T) => void


      render: (this: T & __esri.BaseLayerView2D &{ context: CanvasRenderingContext2D, layer: __esri.Layer } & BaseLayerView2DClassDefinition<T>,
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


