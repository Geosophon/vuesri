--- 
title: SketchViewModel
lang: zh-CN
---

# SketchViewModel

SketchViewModel


## 基础用法

:::demo 
sketch-view-model/basic
:::

## SketchViewModel Props

:::props
sketch-view-model/src/ctx
:::


:::tip
`modelValue` 总是从 `sketchViewModel.layer.graphics` 取值

如果需要初始化添加要素，通过 `layer.graphics` 添加，而不是通过 给`modelValue` 赋值添加

:::