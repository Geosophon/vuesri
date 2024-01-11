--- 
title: FeatureLayer
lang: zh-CN
---

# FeatureLayer

FeatureLayer


## FeatureLayer Props

|prop|type|default|descriptions|
|-|-|-|-|
|[Layer Props](./layer.md#layer-props)| - | - | - |
|[defaultOptions](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html#constructors-summary)|__esri.FeatureLayerProperties|{}|构造函数参数|
|:[renderer](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html#renderer)|__esri.Renderer|-|渲染器，改变要素样式|
|:[definitionExpression](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html#definitionExpression)|String|'1=1'|SQL过滤要素|
|:[popupEnabled](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html#popupEnabled)|Boolean|true|是否启用默认弹窗|
|:cursor|String|-|hover要素时鼠标样式|

## FeatureLayer Emits
|name|arguments|descriptions|
|-|-|-|
|load|view: \__esri.View<br>layer: __esri.FeatureLayer |实例加载后|
|click| view: \__esri.View<br>layer: __esri.FeatureLayer<br>[event](https://developers.arcgis.com/javascript/latest/api-reference/esri-views-View.html#event-click): __esri.ViewClickEvent<br>[hitTestResult](https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html#hitTest): __esri.HitTestResult  <br>result: __esri.GraphicHit // 最上层的要素 |点击事件|
|pointerMove|  view: \__esri.View<br>layer: __esri.FeatureLayer<br> [event](https://developers.arcgis.com/javascript/latest/api-reference/esri-views-View.html#pointer-move): __esri.ViewPointerMoveEvent<br> [hitTestResult](https://developers.arcgis.com/javascript/latest/api-reference/esri-views-MapView.html#hitTest): __esri.HitTestResult <br>result: __esri.GraphicHit // 最上层的要素  |鼠标移动事件|


