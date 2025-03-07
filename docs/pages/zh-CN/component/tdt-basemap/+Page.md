--- 
title: TdtBasemap
lang: zh-CN
---

# TdtBasemap

TdtBasemap


## 基础用法

:::demo 
tdt-basemap/basic/index
:::

## Effect

:::demo
tdt-basemap/effect/index
:::


## Extends

:::demo
tdt-basemap/extends/index
>>>subs
[tdt-basemap/extends/ZjBaseLayer, tdt-basemap/extends/NbBaseLayer]
>>>
:::


## TdtBasemap Props

|prop|type|default|descriptions|
|-|-|-|-|
|:type|'img_c' \| 'vec_c' \| 'ter_c' \| 'img_w' \| 'vec_w' \| 'ter_w'| 'img_c'|天地图图层类型|
|:anno|Boolean|true|是否添加标注层|
|spatialReference|\__esri.SpatialReferenceProperties|{ wkid: `4326` }|`_c`类型可使用`4490`, `4326`<br />`_w`类型可使用 `3857`|
|:[thumbnailUrl](https://developers.arcgis.com/javascript/latest/api-reference/esri-Basemap.html#thumbnailUrl)|String|''|图标|
|orphan|Boolean|false|若为true, 则实例为待挂载的状态|
|:[maxScale](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-TileLayer.html#maxScale)|Number|18|图层最大比例尺|
|:[minScale](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-TileLayer.html#minScale)|Number|1|图层最小比例尺|
|[token](http://lbs.tianditu.gov.cn)|String|-|请求使用的token|
|baseUrlTemplate|String|`https://{subDomain}.tianditu.gov.cn`|天地图服务地址|


## TdtBasemap Emits
|事件|类型|参数|描述|
|-|-|-|-|
|load|__VaBasemap.OnLoad|view: \__esri.View <br /> basemap: __esri.Basemap |Basemap实例加载后|

