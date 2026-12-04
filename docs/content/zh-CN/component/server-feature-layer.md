---
title: ServerFeatureLayer
---

# ServerFeatureLayer

ServerFeatureLayer


## 基础用法

:::demo{preview="server-feature-layer/basic.vue", :ssr='false'}
:::


## Polygon

[elevationInfo](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-WFSLayer.html#elevationInfo)

:::demo{preview="server-feature-layer/polygon.vue", :ssr='false'}
:::

## FeatureReduction

[featureLayer.featureReduction](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html#featureReduction)

:::warning

`SceneView` 不支持聚合 `FeatureReductionCluster`, 参考：

[featureReduction not working](https://community.esri.com/t5/arcgis-javascript-maps-sdk-questions/featurereduction-not-working/m-p/1082715)

[the FeatureReduction doc](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-support-FeatureReductionCluster.html)

:::

:::demo{preview="server-feature-layer/feature-reduction.vue", :ssr='false'}
:::


## CIMSymbol

[CIMSymbol](https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-CIMSymbol.html) 允许我们通过 JSON 来自定义 symbol 样式。

可以通过 [cim-symbol-builder-js](https://github.com/Esri/cim-symbol-builder-js),  在 [web 页面](https://esri.github.io/cim-symbol-builder-js/) 中可视化构建 JSON, 复制到项目中使用。

:::demo{preview="server-feature-layer/cim-symbol.vue", :ssr='false'}
:::




## ServerFeatureLayer Props

|prop|type|default|descriptions|
|-|-|-|-|
|[FeauteLayer Props](./feature-layer.md#featurelayer-props)| - | - | - |
|:[url](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html#url)*|String|-|服务地址|
|:[layerId](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html#layerId)|Number|-|



## ServerFeatureLayer Emits
|name|arguments|descriptions|
|-|-|-|
|[FeatureLayer Emits](./feature-layer.md#featurelayer-emits)| - | - |

