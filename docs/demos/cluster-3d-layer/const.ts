import { ClassBreaksRenderer, PointSymbol3D, SimpleLineSymbol, SimpleMarkerSymbol } from '@vuesri-core/arcgis'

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
defaultClusterRenderer.addClassBreakInfo(0, 5, smSymbol)
defaultClusterRenderer.addClassBreakInfo(5, 10, mdSymbol)
defaultClusterRenderer.addClassBreakInfo(10, 20, lgSymbol)
defaultClusterRenderer.addClassBreakInfo(20, Infinity, xlSymbol)

export {
  defaultClusterRenderer,
}

