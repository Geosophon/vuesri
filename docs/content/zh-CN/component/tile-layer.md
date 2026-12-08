---
title: TileLayer
---

# TileLayer

TileLayer

## 已知限制

+ 不同切片方案的 `TileLayer` 不能同时叠加到地图。项目开发时应该保证坐标系一致。


## 基础用法

:::demo{preview="tile-layer/basic/index.vue", :ssr='false'}
:::

## Sublayers

:::demo{preview="tile-layer/sublayers/index.vue", :ssr='false'}
:::

## Local

坐标系相同，但切片方案有时会存在些许的偏差

这时候可以通过自定义`tileInfo` 来统一 

:::demo{preview="tile-layer/local/index.vue", :ssr='false'}
:::



天地图描述的 `lods`: 

![天地图 lods](../../../images/tdt-lods.png)

自定义服务的 `lods`:

![自定义服务 lods](../../../images/custom-lods.png)


观察对比，实际上是 level 层级存在错位，

这里只需要通过 `levelValue` 来统一即可


## TileLayer Props

|prop|type|default|descriptions|
|-|-|-|-|
|[Layer Props](./layer.md#layer-props)| - | - | - |
|[defaultOptions](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-TileLayer.html#constructors-summary)|__esri.TileLayerProperties|{}|构造函数参数|
