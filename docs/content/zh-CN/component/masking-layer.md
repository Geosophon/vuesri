---
title: MaskingLayer
---

# MaskingLayer

[Masking effect using a custom layer view](https://developers.arcgis.com/javascript/latest/sample-code/custom-lv-masking/) 官方用例的封装

他只能被用于 `MapView`，不支持 `SceneView`




## 基础用法

:::demo{preview="masking-layer/basic.vue", :ssr='false'}
:::


## Index

:::demo{preview="masking-layer/add-index.vue", :ssr='false'}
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
