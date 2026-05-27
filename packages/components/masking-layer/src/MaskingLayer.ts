
import { MaskingLayerView2D } from './MaskingLayerView2D'
import { ScaleRangeLayer, Layer, TileInfo } from '@vuesri-core/arcgis'

const scaleRangeLayer = ScaleRangeLayer as unknown as (base: typeof Layer) => typeof Layer

// Layer
export const MaskingLayer = scaleRangeLayer(Layer).createSubclass({

  properties: {
    color: {},
    geometry: {},
    distance: {},
    tileInfo: TileInfo.create({
      size: 512,
    }),
  },

  constructor () {
    // this.color = [0, 0, 0, 1]
    // this.distance = 10
  },

  createLayerView (view) {
    if (view.type === '2d') {
      return new MaskingLayerView2D({
        view: view,
        layer: this,
      })
    }
  },


}) as unknown as VAEsri.MaskingLayerConstructor
