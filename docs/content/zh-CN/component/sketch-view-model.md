---
title: SketchViewModel
---

# SketchViewModel

SketchViewModel


## 基础用法

:::demo{preview="sketch-view-model/basic.vue", :ssr='false'}
:::

## SketchViewModel Props

|prop|type|default|description|
|---|---|---|---|
|layer|__esri.GraphicsLayer|undefined| sketchViewModel.layer 当前操作图层|
|modelValue|__esri.Graphic[]|() =&gt; ([])| 图层要素 sketchViewModel.layer.graphics|
|multiple|Boolean|true| 是否支持绘制多个要素|


:::tip
`modelValue` 总是从 `sketchViewModel.layer.graphics` 取值

如果需要初始化添加要素，通过 `layer.graphics` 添加，而不是通过 给`modelValue` 赋值添加

:::