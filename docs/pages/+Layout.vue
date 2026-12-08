<!-- https://vike.dev/Layout -->
<template>
  <!-- ConfigProvider 只是个 provide 包装（renderSlot），不会把 class 透传下去，
       所以布局容器要自己建一层，否则 .vuesri-layout 的样式全部失效。 -->
  <ConfigProvider :locale="locale">
    <div class="vuesri-layout">
      <header class="vuesri-header">
        <div class="vuesri-header-inner">
          <a
            class="vuesri-brand"
            :href="base"
          >
            <span class="vuesri-brand-mark">@vuesri/core</span>
            <span class="vuesri-brand-desc">ArcGIS + Vue3 组件库</span>
          </a>

          <nav class="vuesri-nav">
            <!-- current-path 必须自己传：server routing 下 pageContext.urlPathname 在客户端不存在，
                 LayoutNav 内部直接读它做 startsWith 会抛 TypeError（崩溃 + hydration mismatch）。 -->
            <LayoutNav :current-path="contentPath" />
            <a
              href="https://github.com/Geosophon/vuesri"
              target="_blank"
              rel="noopener noreferrer"
            >GitHub</a>
          </nav>

          <div class="vuesri-actions">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main class="vuesri-main">
        <slot />
      </main>
    </div>
  </ConfigProvider>
</template>

<script lang="ts" setup>
import 'element-plus/dist/index.css'
import 'vike-vue-content/index.css'
// 消费者侧的样式（esri 主题 + @vunk/*），见 styles.ts
import './styles'
import { ConfigProvider } from 'vike-vue-content/components/config-provider'
import { LayoutNav } from 'vike-vue-content/components/layout-nav'
import { ThemeToggle } from 'vike-vue-content/components/theme-toggle'
import { useTheme } from 'vike-vue-content/composables/theme'
import { enUS, zhCN } from 'vike-vue-content/locale'
import { usePageContext } from 'vike-vue/usePageContext'

const base = import.meta.env.BASE_URL

// ConfigProvider 的 locale 必须是 `vike-vue-content/locale` 导出的
// 语言对象（含 vvc 文案表），传字符串会让文档组件拿不到文案、
// 直接渲染成 `search.buttonLabel` / `toc.heading` 这类 key。
// 注意：server routing 模式下 `pageContext.urlPathname` 不会传到客户端
// （它只在 client routing 时是 getter），客户端必须退回 `location.pathname`，
// 否则 hydration 阶段 setup 抛 TypeError、整页空白。
const pageContext = usePageContext()
const urlPathname = pageContext.urlPathname
  ?? (typeof window === 'undefined' ? '/' : window.location.pathname)
const locale = urlPathname.startsWith('/en-US') ? enUS : zhCN

// LayoutNav 的 current-path 要的是「去掉站点 base 之后」的路径（它的 item.path 形如
// /zh-CN/component），并且要自己算——框架内部读 pageContext.urlPathname 在 server
// routing 的客户端拿不到值，会抛 TypeError 并留下 hydration mismatch。
const basePrefix = base.endsWith('/') ? base.slice(0, -1) : base
const contentPath = urlPathname === basePrefix || urlPathname === `${basePrefix}/`
  ? '/'
  : urlPathname.startsWith(`${basePrefix}/`)
    ? urlPathname.slice(basePrefix.length)
    : urlPathname

useTheme()
</script>

<style>
/* 框架的移动端文档栏 / 侧边栏吸附位置读这个变量（默认 57px），对齐本站顶栏实际高度 */
:root {
  --vvc-header-height: 59px;
}

html {
  height: 100%;
}

body,
#app,
#page-view {
  height: inherit;
}

.vuesri-layout {
  /* 框架的移动端文档栏 / 侧边栏吸附位置依赖这个变量，默认 57px 与本站顶栏不符 */
  --vvc-header-height: 50px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.vuesri-header {
  position: sticky;
  top: 0;
  z-index: 40;
  border-bottom: 1px solid var(--color-border, rgba(0, 0, 0, 0.08));
  background-color: color-mix(in srgb, var(--color-bg, #fff) 82%, transparent);
  backdrop-filter: blur(12px);
}

.vuesri-header-inner {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0.75rem 1.5rem;
}

.vuesri-brand {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  text-decoration: none;
  color: inherit;
}

.vuesri-brand-mark {
  font-size: 1.125rem;
  font-weight: 600;
}

.vuesri-brand-desc {
  font-size: 0.8125rem;
  color: var(--color-text-muted, rgba(0, 0, 0, 0.55));
}

.vuesri-nav {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-left: auto;
  font-size: 0.875rem;
}

/* 顶栏导航交给框架的 LayoutNav（docs 页读 data.headerNav，其余页面读
   headerNav 配置注入的 pageContext.headerNav），这里只约束它不要抢占 GitHub 链接的空间。 */
.vuesri-nav .vvc-layout-nav {
  flex: 0 0 auto;
}

.vuesri-nav > a {
  color: var(--color-text-muted, rgba(0, 0, 0, 0.55));
  text-decoration: none;
  white-space: nowrap;
}

.vuesri-nav > a:hover {
  color: var(--color-primary, #0e7490);
}

.vuesri-actions {
  display: flex;
  align-items: center;
}

.vuesri-main {
  flex: 1;
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .vuesri-brand-desc {
    display: none;
  }

  .vuesri-header-inner {
    gap: 0.75rem;
    padding: 0.5rem 1rem;
  }
}

/* 框架的 demo 预览容器（.vvc-code-preview-render）没有高度约束，
   VaMapView 内部是 height:100% 的 esri-view，遇到 auto 高度会自己撑开，
   实测单个 demo 能涨到 11 万像素。给地图 demo 一个确定高度。 */
.vvc-code-preview-render .va-map-view {
  width: 100%;
  height: 420px;
}

/* 同理，部分 noscript/占位层也可能没高度，兜底限制预览区高度。 */
.vvc-code-preview-render {
  max-height: 640px;
}
</style>
