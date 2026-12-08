---
title: WmsLayer
---

# WmsLayer

[WmsLayer](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-WMSLayer.html) 



## 基础用法

:::demo{preview="wms-layer/basic.vue", :ssr='false'}
:::



## Query

:::demo{preview="wms-layer/skzz/query.vue", :ssr='false'}
:::

## cql_filter

:::demo{preview="wms-layer/cql_filter/index.vue", :ssr='false'}
:::


## Sublayers

:::demo{preview="wms-layer/sublayers.vue", :ssr='false'}
:::

## Supermap
:::demo{preview="wms-layer/supermap/index.vue", :ssr='false'}
:::


## WmsLayer Http Params 

### GetMap

`request: GetMap` 可以通过客户端信息(地图范围、图片大小等), 由服务端返回影像，以一张图片的形式叠加到地图上。

```js
// 请求的地图图片宽度，单位为像素。
width: 749

// 请求的地图图片高度，单位为像素。
height: 350

// 请求的地图投影坐标系（Spatial Reference System），此处为 EPSG:900913。
srs: EPSG:900913

// 请求的地图范围（Bounding Box），
// 由四个值组成，分别为最小经度、最小纬度、最大经度、最大纬度，
// 单位为投影坐标系的单位（此处为 EPSG:900913）。
bbox: 10825929.19007973,6067036.2460812,14490014.577956963,7779225.679668694


// 请求的服务类型，此处为 GetMap 请求。
format: image/png

// 请求的服务类型，此处为 GetMap 请求。
request: GetMap

// 请求的服务类型，此处为 WMS
service: WMS

// 请求的地图样式，此处为空，表示使用默认样式。
styles: 

// 请求的地图是否为透明背景，此处为透明背景
transparent: TRUE

// 请求的 WMS 版本，此处为 1.1.1 版本
version: 1.1.1

// 请求的地图图层，如果是多个 用 , 分割
layers: OSM-WMS
```


## WmsLayer Props
|prop|type|default|description|
|---|---|---|---|
|[Layer Props](./layer.md#layer-props)| - | - | - |
|defaultOptions|__esri.WMSLayerProperties|() =&gt; ({} as __esri.WMSLayerProperties)||
|url|String|''||
|sublayers|__esri.WMSSublayerProperties[]|||
|customParameters|NormalObject|() =&gt; ({})||
