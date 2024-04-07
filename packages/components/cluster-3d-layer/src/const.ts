import { ClassBreaksRenderer, Color, SimpleLineSymbol, SimpleMarkerSymbol, TextSymbol } from '@vuesri-core/arcgis'

export const defaultFlareSymbol = new SimpleMarkerSymbol({
  size: 14,
  color: new Color([0, 0, 0, 0.5]),
  outline: new SimpleLineSymbol({ 
    color: new Color([255, 255, 255, 0.5]),
    width: 1, 
  }),
})



export const defaultTextSymbol =  new TextSymbol({
  color: new Color([255, 255, 255]),
  font: {
    size: 10,
    family: 'arial',
  },
  yoffset: -3,
})

export const defaultFlareTextSymbol = new TextSymbol({
  color: new Color([255, 255, 255]),
  font: {
    size: 6,
    family: 'arial',
  },
  yoffset: -2, 
})


const defaultClusterRenderer = new ClassBreaksRenderer({
  defaultSymbol: new SimpleMarkerSymbol({
    size: 6,
    color: '#FF0000',
  }),
  field: 'clusterCount',
})
const smSymbol = new SimpleMarkerSymbol({ size: 22, outline: new SimpleLineSymbol({ color: [221, 159, 34, 0.8] }), color: [255, 204, 102, 0.8] })
const mdSymbol = new SimpleMarkerSymbol({ size: 24, outline: new SimpleLineSymbol({ color: [82, 163, 204, 0.8] }), color: [102, 204, 255, 0.8] })
const lgSymbol = new SimpleMarkerSymbol({ size: 28, outline: new SimpleLineSymbol({ color: [41, 163, 41, 0.8] }), color: [51, 204, 51, 0.8] })
const xlSymbol = new SimpleMarkerSymbol({ size: 32, outline: new SimpleLineSymbol({ color: [200, 52, 59, 0.8] }), color: [250, 65, 74, 0.8] })
defaultClusterRenderer.addClassBreakInfo(0, 19, smSymbol)
defaultClusterRenderer.addClassBreakInfo(20, 150, mdSymbol)
defaultClusterRenderer.addClassBreakInfo(151, 1000, lgSymbol)
defaultClusterRenderer.addClassBreakInfo(1001, Infinity, xlSymbol)

export {
  defaultClusterRenderer,
}