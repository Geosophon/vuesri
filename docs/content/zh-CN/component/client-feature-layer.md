---
title: ClientFeatureLayer
---

# ClientFeatureLayer

ClientFeatureLayer


## 基础用法

:::demo{preview="client-feature-layer/basic/index.vue", :ssr='false'}
:::

## Heatmap

:::demo{preview="client-feature-layer/heatmap/index.vue", :ssr='false'}
:::


## geojson

:::demo{preview="client-feature-layer/geojson/index.vue", :ssr='false'}
:::



## ClientFeatureLayer Props

|prop|type|default|descriptions|
|-|-|-|-|
|[FeauteLayer Props](./feature-layer.md#featurelayer-props)| - | - | - |
|:[source](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html#source)*|__esri.Graphic[]|-|数据源|
|[fields](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html#fields)*|__esri.FieldProperties[]|-|定义字段|
|[geometryType](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html#geometryType)*|"point"\|"multipoint"\|"polyline"\|"polygon"\|"multipatch"\|"mesh"|-|图层类型|
|[objectIdField](https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html#objectIdField)*|String|-|`oid`的字段名称<br>对应值的类型需要是number|



## ClientFeatureLayer Emits
|name|arguments|descriptions|
|-|-|-|
|[FeatureLayer Emits](./feature-layer.md#featurelayer-emits)| - | - |

