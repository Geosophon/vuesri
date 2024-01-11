# 快速开始

本节将介绍如何在项目中使用 @vunk/core。

## 安装

```shell
# pnpm
$ pnpm install @vunk/core@alpha @vuesri/core @arcgis/core
```

## 推荐用法


### 单组件引入

```typescript
// main.ts
import '@vunk/core/index.css'
import '@vuesri/core/index.css'

```

```vue
<script lang="ts" setup>
import { VaMapView } from '@vuesri/core'
import Map from '@arcgis/core/Map'

const map:__esri.Map = new Map({
  basemap: 'arcgis-imagery',
})
const defaultOptions: __esri.MapViewProperties = {
  map,
  center: [-109.254161, 44.920980],
  zoom: 18,
}
</script>
<template>
  <VaMapView class="demo-map-view" :defaultOptions="defaultOptions"></VaMapView>
</template>
```



## 开始使用

您可以从现在起启动您的项目。 对于每个组件的用法，请参考单个组件对应的文档。
