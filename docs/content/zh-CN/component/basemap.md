---
title: Basemap
---

# Basemap

[Basemap](https://developers.arcgis.com/javascript/latest/api-reference/esri-Basemap.html)


## 基础用法

:::demo{preview="basemap/basic.vue", :ssr='false'}
:::

## LayerComponent

:::demo{preview="basemap/layer-component.vue", :ssr='false'}
:::

## ChangeBasemap

:::demo{preview="basemap/change-basemap/index.vue", :ssr='false'}
:::


## Basemap Props

|prop|type|default|descriptions|
|-|-|-|-|
|[defaultOptions](https://developers.arcgis.com/javascript/latest/api-reference/esri-Basemap.html#constructors-summary)|__esri.BasemapProperties|{}|构造函数参数|
|:[baseLayers](https://developers.arcgis.com/javascript/latest/api-reference/esri-Basemap.html#baseLayers)|\_\_esri.CollectionProperties<\_\_esri.LayerProperties><br />__esri.LayerProperties[] | - |图层配置|
|orphan|Boolean|false|若为true, 则实例为待挂载的状态|
|:[spatialReference](https://developers.arcgis.com/javascript/latest/api-reference/esri-Basemap.html#spatialReference)|__esri.SpatialReferenceProperties|-|底图坐标系|
|:[thumbnailUrl](https://developers.arcgis.com/javascript/latest/api-reference/esri-Basemap.html#thumbnailUrl)|String|''|图标|
