---
title: WfsLayer
lang: zh-CN
---

# WfsLayer

WfsLayer


## 基础用法

:::demo 
wfs-layer/basic
:::

<!-- ## Geoserver

:::demo
wfs-layer/geoserver
::: -->



## Capabilities
:::demo 
wfs-layer/capabilities/index
>>>subs
[wfs-layer/capabilities/rest-wfs-layer]
>>>
:::


## WfsLayer Props

|prop|type|default|descriptions|
|-|-|-|-|
|[FeatureLayer Props](./feature-layer.md#featurelayer-props)| - | - | - |
|[defaultOptions](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-WFSLayer.html#properties-summary)|__esri.WFSLayerProperties|{}|构造函数参数|
|url| string | -  | The url to the WFS service.|
|name| string| - | The name of the layer in the WFS service to display, excluding the namespace.|
|namespaceUri| string | - | The namespace URI for the layer name.|
|geometryType| __esri.WFSLayer['geometryType'] |- |  The geometry type of features in the layer. |
|wfsLayerInfo| __esri.WFSLayerInfo | - | 可通过 [layerInfo](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-WFSLayer.html#fromWFSLayerInfo) 实例化图层 |
|customParameters| Object | - | An object containing key/value pairs of custom parameters to pass to the WFS service.|

## GeoServer 

### WFS

示例 https://geobretagne.fr/geoserver/wfs

WFS（Web Feature Service）服务，用于查询和检索地理数据的矢量要素信息。WFS服务可以返回符合查询条件的要素集合，以 GML、GeoJSON 或其他格式进行交互。

> GML是基于XML的格式，它可以表示各种几何要素和属性，以及特定要素之间的关系。GML可以用于在不同的GIS应用程序之间传输、共享和存储地理数据。它是OGC标准之一，可以在不同的GIS软件中进行读写和交互。
>
> GeoJSON是基于JSON的格式，它使用了一种简单的语法来表示点、线、面等几何要素和属性信息。GeoJSON通常用于在Web应用程序中传输和呈现地理数据，例如在Web地图中显示地图要素。它是一种轻量级格式，易于使用和处理。


### OWS

示例 https://geobretagne.fr/geoserver/ows

OWS（OpenGIS Web Service）服务，用于提供各种 GIS Web 服务，如 WMS、WFS、WCS 等。OWS是一个通用的、基于 XML 的 Web 服务规范，旨在提高不同GIS平台之间的互操作性。

