---
title: DerivedFeatureLayer
---

# DerivedFeatureLayer

从已有layer实例中，通过[layer.queryFeatures()](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html#queryFeatures) 创建 一个新的`FeatureLayer`实例, 该实例由客户端渲染



## 基础用法

:::demo{preview="derived-feature-layer/basic.vue", :ssr='false'}
:::

## QueryGeometry

:::demo{preview="derived-feature-layer/query-geometry.vue", :ssr='false'}
:::

## DerivedFeatureLayer Props

|prop|type|default|descriptions|
|-|-|-|-|
|[FeauteLayer Props](./feature-layer.md#featurelayer-props)| - | - | - |
|:[query](https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-Query.html)*|__esri.QueryProperties|-|查询条件|


## DerivedFeatureLayer Emits

|name|arguments|descriptions|
|-|-|-|
|[FeatureLayer Emits](./feature-layer.md#featurelayer-emits)| - | - |

