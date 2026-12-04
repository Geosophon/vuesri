---
title: Sketch
---

# Sketch

[Sketch](https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Sketch.html)



## 基础用法

:::demo{preview="sketch/basic.vue", :ssr='false'}
:::

## InLayer

:::demo{preview="sketch/in-layer/index.vue", :ssr='false'}
:::

## AddUI

:::demo{preview="sketch/add-ui/index.vue", :ssr='false'}
:::

## WithoutUI

:::demo{preview="sketch/without-ui/index.vue", :ssr='false'}
:::

## Dialog

:::demo{preview="sketch/dialog/index.vue", :ssr='false'}
:::

## Sketch Props

|prop|type|default|descriptions|
|-|-|-|-|
|[defaultOptions](https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Sketch.html#methods-summary)| __esri.SketchProperties | {} | 构造函数参数 |
|v-model| __esri.Graphic[] | - | 当前绘制内容|
|:multiple | boolean | true | 允许绘制多个 |
|:[availableCreatureTools](https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Sketch.html#availableCreateTools)|string[]|-|Property controlling the visibility and order of create tool buttons.|
|:position|__UiAddPosition|'top-right'|ui添加位置|
|modelValueInitFrom| 'modelValue'\|'layerGraphics' | 'modelValue' | 初始化数据来源|
|:viewModelPointSymbol|__esri.SketchViewModel['pointSymbol']| - | 绘制点样式 |
|:viewModelPolygonSymbol|__esri.SketchViewModel['polygonSymbol']| - | 绘制面样式 |
|:viewModelPolylineSymbol|__esri.SketchViewModel['polylineSymbol']| - | 绘制线样式 |
|:viewModelActiveFillSymbol|__esri.SketchViewModel['activeFillSymbol']| - | 激活面样式 |


## Sketch Emits 
|name|arguments|descriptions|
|-|-|-|
|load|view: \__esri.View<br>sketch: __esri.Sketch |实例加载后|
|complete| __esri.SketchCreateEvent \| __esri.SketchUpdateEvent | 创建或修改完成时 |
|update| __esri.SketchUpdateEvent | 修改时 |
|create| __esri.SketchCreateEvent | 创建时 |

