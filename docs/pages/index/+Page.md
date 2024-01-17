<script setup>
import { defineAsyncComponent } from 'vue'
const BasicMapView = defineAsyncComponent(() => import('./basic-map-view.vue'))
</script>


# 快速开始

本节将介绍如何在项目中使用 @vuesri/core .

## 安装

```shell
# pnpm or npm or yarn
$ pnpm install @vunk/core@alpha @vuesri/core @arcgis/core
```

## 开始

```typescript
// main.ts
import '@vunk/core/index.css'
import '@vuesri/core/index.css'

```

```vue
<script lang="ts" setup>
import { VaMapView, VaTdtBasemap } from '@vuesri/core'
const defaultOptions: __esri.MapViewProperties = {
  center: [120, 30],
  zoom: 9,
}
</script>
<template>
  <VaMapView :defaultOptions="defaultOptions">
    <VaTdtBasemap />
  </VaMapView>
</template>
```

<ClientOnly>
  <BasicMapView></BasicMapView>
</ClientOnly>



## 使用

您可以从现在起启动您的项目。 对于每个组件的用法，请参考单个组件对应的文档。如

[MapView](/zh-CN/component/map-view)

[TdtBasemap](/zh-CN/component/tdt-basemap)
