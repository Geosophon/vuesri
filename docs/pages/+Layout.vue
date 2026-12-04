<!-- https://vike.dev/Layout -->
<template>
  <ConfigProvider
    :locale="locale"
    class="vuesri-layout"
  >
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
          <a :href="`${base}zh-CN`">文档</a>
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
  </ConfigProvider>
</template>

<script lang="ts" setup>
import 'element-plus/dist/index.css'
import 'vike-vue-content/index.css'
import { ConfigProvider } from 'vike-vue-content/components/config-provider'
import { ThemeToggle } from 'vike-vue-content/components/theme-toggle'
import { useTheme } from 'vike-vue-content/composables/theme'
import { enUS, zhCN } from 'vike-vue-content/locale'
import { usePageContext } from 'vike-vue/usePageContext'

const base = import.meta.env.BASE_URL

// ConfigProvider 的 locale 必须是 `vike-vue-content/locale` 导出的
// 语言对象（含 vvc 文案表），传字符串会让文档组件拿不到文案、
// 直接渲染成 `search.buttonLabel` / `toc.heading` 这类 key。
const pageContext = usePageContext()
const locale = pageContext.urlPathname.startsWith('/en-US') ? enUS : zhCN

useTheme()
</script>

<style>
html {
  height: 100%;
}

body,
#app,
#page-view {
  height: inherit;
}

.vuesri-layout {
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
  gap: 1rem;
  margin-left: auto;
  font-size: 0.875rem;
}

.vuesri-nav a {
  color: var(--color-text-muted, rgba(0, 0, 0, 0.55));
  text-decoration: none;
}

.vuesri-nav a:hover {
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
</style>
