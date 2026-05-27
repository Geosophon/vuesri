import Graphic from '@arcgis/core/Graphic'
import Polygon from '@arcgis/core/geometry/Polygon'
import Point from '@arcgis/core/geometry/Point'
import Polyline from '@arcgis/core/geometry/Polyline'
import Extent from '@arcgis/core/geometry/Extent'

import CIMSymbol from '@arcgis/core/symbols/CIMSymbol'
import PolygonSymbol3D from '@arcgis/core/symbols/PolygonSymbol3D'
import SimpleMarkerSymbol from '@arcgis/core/symbols/SimpleMarkerSymbol'
import PointSymbol3D from '@arcgis/core/symbols/PointSymbol3D'
import PictureMarkerSymbol from '@arcgis/core/symbols/PictureMarkerSymbol'
import SimpleFillSymbol from '@arcgis/core/symbols/SimpleFillSymbol'
import FillSymbol3DLayer from '@arcgis/core/symbols/FillSymbol3DLayer'
import SimpleLineSymbol from '@arcgis/core/symbols/SimpleLineSymbol'
import ExtrudeSymbol3DLayer from '@arcgis/core/symbols/ExtrudeSymbol3DLayer'
import TextSymbol from '@arcgis/core/symbols/TextSymbol'


import ClassBreaksRenderer from '@arcgis/core/renderers/ClassBreaksRenderer'
import HeatmapRenderer from '@arcgis/core/renderers/HeatmapRenderer'
import SimpleRenderer from '@arcgis/core/renderers/SimpleRenderer'

import * as heatmapRendererCreator from '@arcgis/core/smartMapping/renderers/heatmap'
import esriConfig from '@arcgis/core/config'



import ColorVariable from '@arcgis/core/renderers/visualVariables/ColorVariable'
import Color from '@arcgis/core/Color'
import Map from '@arcgis/core/Map'



import FeatureReductionSelection from '@arcgis/core/layers/support/FeatureReductionSelection'


import * as wfsUtils from '@arcgis/core/layers/ogc/wfsUtils'
import BasemapToggle from '@arcgis/core/widgets/BasemapToggle'
import BuildingExplorer from '@arcgis/core/widgets/BuildingExplorer'

import BuildingSceneLayer from '@arcgis/core/layers/BuildingSceneLayer'

import FeatureLayer from '@arcgis/core/layers/FeatureLayer'


import GeoJSONLayer from '@arcgis/core/layers/GeoJSONLayer'

import GraphicsLayer from '@arcgis/core/layers/GraphicsLayer'
import ImageryLayer from '@arcgis/core/layers/ImageryLayer'

import ImageryTileLayer from '@arcgis/core/layers/ImageryTileLayer'

import MapImageLayer from '@arcgis/core/layers/MapImageLayer'


import TileInfo from '@arcgis/core/layers/support/TileInfo'
import { ScaleRangeLayer } from '@arcgis/core/layers/mixins/ScaleRangeLayer'
import Layer from '@arcgis/core/layers/Layer'

import Handles from '@arcgis/core/core/Handles'

// import * as projection from '@arcgis/core/geometry/projection'

import BaseLayerView2D from '@arcgis/core/views/2d/layers/BaseLayerView2D'


import PopupTemplate from '@arcgis/core/PopupTemplate'

import Print from '@arcgis/core/widgets/Print'
import SceneLayer from '@arcgis/core/layers/SceneLayer'
import SceneView from '@arcgis/core/views/SceneView'

import Sketch from '@arcgis/core/widgets/Sketch'
import Slice from '@arcgis/core/widgets/Slice'
import Sublayer from '@arcgis/core/layers/support/Sublayer'

import SpatialReference from '@arcgis/core/geometry/SpatialReference'

import WebTileLayer from '@arcgis/core/layers/WebTileLayer'
import WFSLayer from '@arcgis/core/layers/WFSLayer'
import WMSLayer from '@arcgis/core/layers/WMSLayer'

import esriRequest from '@arcgis/core/request'
import WMTSLayer from '@arcgis/core/layers/WMTSLayer'
import Zoom from '@arcgis/core/widgets/Zoom'
import TileLayer from '@arcgis/core/layers/TileLayer'
import Basemap from '@arcgis/core/Basemap'

import MapView from '@arcgis/core/views/MapView'
import VectorTileLayer from '@arcgis/core/layers/VectorTileLayer'
import AreaMeasurement3D from '@arcgis/core/widgets/AreaMeasurement3D'

import Query from '@arcgis/core/rest/support/Query'
import * as query from '@arcgis/core/rest/query'
import FeatureReductionCluster from '@arcgis/core/layers/support/FeatureReductionCluster'
import Field from '@arcgis/core/layers/support/Field'
import { subclass, property, aliasOf, cast } from '@arcgis/core/core/accessorSupport/decorators'
import BaseElevationLayer from '@arcgis/core/layers/BaseElevationLayer'

import ElevationLayer from '@arcgis/core/layers/ElevationLayer'
import { union } from '@arcgis/core/geometry/geometryEngine'
import Renderer from '@arcgis/core/renderers/Renderer'
import * as webMercatorUtils from '@arcgis/core/geometry/support/webMercatorUtils'
import DirectLineMeasurement3D from '@arcgis/core/widgets/DirectLineMeasurement3D'
import SketchViewModel from '@arcgis/core/widgets/Sketch/SketchViewModel'

import Circle from '@arcgis/core/geometry/Circle'


import * as geometryEngine from '@arcgis/core/geometry/geometryEngine'
import NavigationToggleViewModel from '@arcgis/core/widgets/NavigationToggle/NavigationToggleViewModel'

import NavigationToggle from '@arcgis/core/widgets/NavigationToggle'




export {
  TileLayer,
  Basemap,
  Graphic,
  Polygon,
  Point,
  Polyline,
  Extent,
  PolygonSymbol3D,
  SimpleMarkerSymbol,
  PointSymbol3D,
  PictureMarkerSymbol,
  SimpleFillSymbol,
  FillSymbol3DLayer,
  SimpleLineSymbol,
  CIMSymbol,
  HeatmapRenderer,
  SimpleRenderer,
  heatmapRendererCreator,
  ColorVariable,
  Color,
  Map,
  FeatureReductionSelection,
  wfsUtils,
  BasemapToggle,
  BuildingExplorer,
  BuildingSceneLayer,
  FeatureLayer,
  GeoJSONLayer,
  GraphicsLayer,
  ImageryLayer,
  ImageryTileLayer,
  MapImageLayer,
  TileInfo,
  ScaleRangeLayer,
  Layer,
  Handles,
  // projection,
  BaseLayerView2D,
  PopupTemplate,
  Print,
  SceneLayer,
  SceneView,
  Sketch,
  Slice,
  Sublayer,
  SpatialReference,
  WebTileLayer,
  WFSLayer,
  WMSLayer,
  esriRequest,
  WMTSLayer,
  Zoom,
  esriConfig,
  MapView,
  VectorTileLayer,
  AreaMeasurement3D,
  ExtrudeSymbol3DLayer,
  Query,
  query,
  FeatureReductionCluster,
  Field,
  subclass, property, aliasOf, cast,
  TextSymbol,
  ClassBreaksRenderer,
  BaseElevationLayer,
  ElevationLayer,
  union,
  Renderer,
  webMercatorUtils,
  DirectLineMeasurement3D,
  SketchViewModel,
  Circle,
  geometryEngine,
  NavigationToggleViewModel,
  NavigationToggle,
}

