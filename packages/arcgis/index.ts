import Graphic from 'esri/Graphic'
import { Polygon, Point, Polyline, Extent } from 'esri/geometry'

import { PolygonSymbol3D, SimpleMarkerSymbol, PointSymbol3D, PictureMarkerSymbol, SimpleFillSymbol, FillSymbol3DLayer, SimpleLineSymbol, CIMSymbol, ExtrudeSymbol3DLayer, TextSymbol } from 'esri/symbols'
import { ClassBreaksRenderer, HeatmapRenderer, SimpleRenderer } from 'esri/renderers'
import * as heatmapRendererCreator from 'esri/smartMapping/renderers/heatmap'
import esriConfig from 'esri/config'



import ColorVariable from 'esri/renderers/visualVariables/ColorVariable'
import Color from 'esri/Color'
import Map from 'esri/Map'



import FeatureReductionSelection from 'esri/layers/support/FeatureReductionSelection'


import * as wfsUtils from 'esri/layers/ogc/wfsUtils'
import BasemapToggle from 'esri/widgets/BasemapToggle'
import BuildingExplorer from 'esri/widgets/BuildingExplorer'

import BuildingSceneLayer from 'esri/layers/BuildingSceneLayer'

import FeatureLayer from 'esri/layers/FeatureLayer'


import GeoJSONLayer from 'esri/layers/GeoJSONLayer'

import GraphicsLayer from 'esri/layers/GraphicsLayer'
import ImageryLayer from 'esri/layers/ImageryLayer'

import ImageryTileLayer from 'esri/layers/ImageryTileLayer'

import MapImageLayer from 'esri/layers/MapImageLayer'


import TileInfo from 'esri/layers/support/TileInfo'
import { ScaleRangeLayer } from 'esri/layers/mixins/ScaleRangeLayer'
import Layer from 'esri/layers/Layer'

import Handles from 'esri/core/Handles'

import * as projection from 'esri/geometry/projection'
import BaseLayerView2D from 'esri/views/2d/layers/BaseLayerView2D'


import PopupTemplate from 'esri/PopupTemplate'

import Print from 'esri/widgets/Print'
import SceneLayer from 'esri/layers/SceneLayer'
import SceneView from 'esri/views/SceneView'

import Sketch from 'esri/widgets/Sketch'
import Slice from 'esri/widgets/Slice'
import Sublayer from 'esri/layers/support/Sublayer'
import  * as externalRenderers from 'esri/views/3d/externalRenderers'

import SpatialReference from 'esri/geometry/SpatialReference'

import WebTileLayer from 'esri/layers/WebTileLayer'
import WFSLayer from 'esri/layers/WFSLayer'
import WMSLayer from 'esri/layers/WMSLayer'

import esriRequest from 'esri/request'
import WMTSLayer from 'esri/layers/WMTSLayer'
import Zoom from 'esri/widgets/Zoom'
import TileLayer from 'esri/layers/TileLayer'
import Basemap from 'esri/Basemap'

import MapView from 'esri/views/MapView'
import VectorTileLayer from 'esri/layers/VectorTileLayer'
import AreaMeasurement3D from 'esri/widgets/AreaMeasurement3D'

import Query from 'esri/rest/support/Query'
import * as query from 'esri/rest/query'
import FeatureReductionCluster from 'esri/layers/support/FeatureReductionCluster'
import Field from 'esri/layers/support/Field'
import { subclass, property, aliasOf, cast } from 'esri/core/accessorSupport/decorators'
import BaseElevationLayer from 'esri/layers/BaseElevationLayer'

import ElevationLayer from 'esri/layers/ElevationLayer'
import { union } from 'esri/geometry/geometryEngine'
import Renderer from 'esri/renderers/Renderer'
import * as webMercatorUtils from 'esri/geometry/support/webMercatorUtils'
import DirectLineMeasurement3D from 'esri/widgets/DirectLineMeasurement3D'
import SketchViewModel from 'esri/widgets/Sketch/SketchViewModel'

import Circle from 'esri/geometry/Circle'


import * as geometryEngine from 'esri/geometry/geometryEngine'
import NavigationToggleViewModel from 'esri/widgets/NavigationToggle/NavigationToggleViewModel'

import NavigationToggle from 'esri/widgets/NavigationToggle'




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
  projection,
  BaseLayerView2D,
  PopupTemplate,
  Print,
  SceneLayer,
  SceneView,
  Sketch,
  Slice,
  Sublayer,
  externalRenderers,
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

