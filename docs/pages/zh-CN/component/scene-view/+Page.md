--- 
title: SceneView
lang: zh-CN
---

# SceneView

SceneView


## 基础用法

:::demo 
scene-view/basic
:::


## ViewWhen

:::demo 
scene-view/view-when
:::

## DisableRotation

:::demo 
scene-view/disable-rotation/index
>>>subs
[scene-view/disable-rotation/core]
>>>
:::

## LocalConstraints

The altitude [constraint](https://developers.arcgis.com/javascript/latest/api-reference/esri-views-SceneView.html#constraints) is only supported in scenes with global viewingMode.

:::demo 
scene-view/localConstraints
:::

## SceneView Props

|prop|type|default|descriptions|
|-|-|-|-|
|[defaultOptions](https://developers.arcgis.com/javascript/latest/api-reference/esri-views-SceneView.html#properties-summary)|__esri.MapViewProperties|{}|构造函数参数|
|:cursor|string|''|鼠标移动到地图容器上的css样式|

## SceneView Slots
|name| arguments | descriptions |
| - | - | - |
| default | - | in `.esri-view-user-storage` |
| before | - | view dom 前 |
| after | - | view dom 后 |


## SceneView Mitter
|name|arguments|descriptions|
| - | - | - |
|[View Mitter](./view.md#view-mitter)| - | - |


