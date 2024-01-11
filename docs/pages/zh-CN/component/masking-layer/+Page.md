--- 
title: MaskingLayer
lang: zh-CN
---

# MaskingLayer

MaskingLayer


## 基础用法

:::demo 
masking-layer/basic
:::

## MaskingLayer Props

|prop|type|default|descriptions|
|-|-|-|-|
|[Layer Props](./layer.md#layer-props)| - | - | - |
|:geometry*|__esri.Geometry|-|遮罩形状|
|:distance*|number (> 0)|24|边缘羽化距离|
|:color|number[]|[0, 0, 0, 0.7]|遮罩颜色|
|[tileInfo](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-support-TileInfo.html)|__esri.TileInfo|-|遮罩需要根据tileInfo绘制<br>当取不到底图的tileInfo时需要自定义|
|spatialReference|__esri.SpatialReferenceProperties|-|geometry若无坐标系，使用此属性|
