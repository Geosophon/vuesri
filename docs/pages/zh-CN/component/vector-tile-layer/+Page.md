--- 
title: VectorTileLayer
lang: zh-CN
---

# VectorTileLayer

VectorTileLayer


## 基础用法

<!-- :::demo 
vector-tile-layer/basic
::: -->

<!-- ## SKZZ
:::demo
vector-tile-layer/skzz
::: -->

<!-- ## JSON
:::demo
vector-tile-layer/mars3d
::: -->

## 4326

矢量切片服务中的 [tile_matrix_set](https://api.maptiler.com/tiles/v3-4326/tiles.json?key=pSHUA9sSkNny3iqoWG4P&f=json&token=pSHUA9sSkNny3iqoWG4P) 信息, 与 ArcGIS 使用的 tileInfo 格式不同， 导致api读取不到正确的切片方案信息, 而无法正确的显示图层。


在 tiles.json 文件中增加 tileInfo 信息，可以看到图层正常工作。


:::demo
vector-tile-layer/4326
:::

<!-- ## Geoserver
:::demo
vector-tile-layer/geoserver
::: -->

## PG
:::demo
vector-tile-layer/pg
:::

## VectorTileLayer Props

:::props
vector-tile-layer/src/ctx
>>>before
|[Layer Props](./layer#layer-props)| - | - | - |
>>>
:::
