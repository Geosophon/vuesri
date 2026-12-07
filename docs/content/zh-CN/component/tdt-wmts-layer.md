---
title: TdtWmtsLayer
---

# TdtWmtsLayer

按照 WMTS 规范 ，创建的天地图 `WMTSLayer` 图层。

该图层的 `tileInfo` 是 `GetCapabilities` 请求返回的信息决定的。

多个切片图层叠加时,需要保持 `tileInfo` 一致。

我们更建议使用 [TdtWebTileLayer](../web-tile-layer/+Page.md), 使得`tileInfo` 更加可控。


## 基础用法

:::demo{preview="tdt-wmts-layer/basic.vue", :ssr='false'}
:::

## SceneView

:::demo{preview="tdt-wmts-layer/scene-view.vue", :ssr='false'}
:::



:::warning
GetCapabilities 实际返回了 SupportedCRS - urn:ogc:def:crs:EPSG::900913

直接叠加在 SceneView 中, 会出现错位

在实际使用中, 需要使用 EPSG:3857. 组件内部对 SupportedCRS 直接进行了重写
:::

## TdtWmtsLayer Props
|prop|type|default|description|
|---|---|---|---|
|[WmtsLayer Props](./wmts-layer#WmtsLayer-Props)| - | - | - |
|type|<br/>      'img_c'\|'vec_c'\|'ter_c'\|'img_w'\|'vec_w'\|'ter_w'\|<br/>      'cia_c'\|'cva_c'\|'cta_c'\|'cia_w'\|'cva_w'\|'cta_w'<br/>    |'img_c'||
|token|String|''|天地图 tk，由使用方传入；也可全局 setDefaultTdtToken 设置默认值|
