/**
 * 站点是 `@vuesri/core` 的消费者，组件库本身不带任何全局样式表
 * （组件里的 `<style>` 由 Vite 随 SFC 一起打包，但第三方依赖的样式得宿主自己引），
 * 顺序和《快速开始》里给用户的接入示例保持一致。
 *
 * 1) ArcGIS SDK 的主题样式：`@arcgis/core` 是 ESM 包，**不会**自动注入主题。
 *    缺了它 `.esri-view` 不是 `position: relative`、`.esri-ui` 不是 `position: absolute`，
 *    地图画布还在（尺寸由 JS 写死），但所有 widget / UI 容器都会塌成静态块、
 *    控件没有按钮样式 —— 典型症状就是"地图能出图，UI 全散架"。
 * 2) `@vunk/*`：`vk-corner-*` 的绝对定位、折叠动画、表单控件样式。
 */
import '@arcgis/core/assets/esri/themes/light/main.css'
import '@vunk/core/index.css'
import '@vunk/form/index.css'
import '@vunk/skzz/index.css'
