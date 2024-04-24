--- 
title: MediaTileLayer
lang: zh-CN
---

# MediaTileLayer

客户端根据 extent 获取当前可视化区域内贴图列表

分别将列表内要素叠加到地图上



## 基础用法

:::demo 
media-tile-layer/basic
:::

## MediaTileLayer Props

:::props
media-tile-layer/src/ctx
:::


## MediaTileLayer Other


:::details Body 参数  application/json

```json
{
  "scale": 1123554.9027279573,
  "layerName": "cx-test",
  "extent": {
    "spatialReference": {
      "wkid": 4326
    },
    "xmin": 120.65428463577682,
    "ymin": 29.23810475229507,
    "xmax": 121.99753471864986,
    "ymax": 30.281311033482393
  },
  "height": 450,
  "width": 503
}
```
:::

:::details 接口返回示例

```json
{
  "elements": [
    {
      "type": "image",
      "id": "string",
      "url": "string",
      "extent": {
        "xmin": 0,
        "ymin": 0,
        "xmax": 0,
        "ymax": 0,
        "spatialReference": {
          "wkid": 0,
          "wkt": "string"
        }
      }
    }
  ],
  "zoom": 0
}
```