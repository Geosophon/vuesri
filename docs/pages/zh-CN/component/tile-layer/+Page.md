--- 
title: TileLayer
lang: zh-CN
---

# TileLayer

TileLayer

## 已知限制

+ 不同切片方案的 `TileLayer` 不能同时叠加到地图。项目开发时应该保证坐标系一致。


## 基础用法

:::demo 
tile-layer/basic/index
:::

## Sublayers

:::demo 
tile-layer/sublayers/index
>>>tabs
[tile-layer/sublayers/sublayer-log]
>>>
:::

## Local

坐标系相同，但切片方案有时会存在些许的偏差

这时候可以通过自定义`tileInfo` 来统一 

:::demo
tile-layer/local/index
>>>tabs
[tile-layer/local/lods]
>>>
:::



天地图描述的 `lods`: 

![Alt text](./tdt-lods.png)

自定义服务的 `lods`:

![Alt text](./custom-lods.png)


观察对比，实际上是 level 层级存在错位，

这里只需要通过 `levelValue` 来统一即可


## TileLayer Props

|prop|type|default|descriptions|
|-|-|-|-|
|[Layer Props](./layer.md#layer-props)| - | - | - |
|[defaultOptions](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-TileLayer.html#constructors-summary)|__esri.TileLayerProperties|{}|构造函数参数|
