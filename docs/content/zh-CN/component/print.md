---
title: Print
---

# Print

Print


## 基础用法

:::warning

已知限制: esri 打印服务, 在进行打印时，WebTileLayer 指定的`tileInfo`信息不生效（易智瑞技术支持中心已确认为 bug）. 导致非`3857`坐标系下, 结果存在偏移。[查看示例](https://codepen.io/eralchen/pen/NWBgdwx?editors=1001)

:::

:::demo{preview="print/basic.vue", :ssr='false'}
:::


## Print Props
|prop|type|default|description|
|---|---|---|---|
|defaultOptions|__esri.PrintProperties|() =&gt; ({})|https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Print.html#constructors-summary|
|position|UiAddPosition|'top-right' as UiAddPosition||
|orphan|Boolean|false||

## 其他


### 保存为图片输出

:::demo{preview="print/to-img.vue", :ssr='false'}
:::



