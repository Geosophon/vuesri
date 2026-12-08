<template>
  <section class="landing">
    <h1>@vuesri/core</h1>
    <p class="landing-desc">
      基于 ArcGIS Maps SDK for JavaScript 的 Vue3 地图组件库。
    </p>

    <div class="landing-actions">
      <Link
        href="/zh-CN/guide/quick-start"
        class="landing-primary"
        data-vike="false"
      >
        开始使用 →
      </Link>
      <Link href="/en-US/component/map-view">
        English docs
      </Link>
      <a
        href="https://github.com/Geosophon/vuesri"
        target="_blank"
        rel="noopener noreferrer"
      >GitHub</a>
    </div>
  </section>
</template>

<script lang="ts" setup>
// vike-vue-content 的 <Link> 自己会拼上站点 base（resolveBaseServer），
// 所以这里的 href 一律写站内绝对路径，不要再手工加 BASE_URL。
import { Link } from 'vike-vue-content/components/link'
</script>

<style scoped>
.landing {
  max-width: 720px;
  margin: 12vh auto 0;
  padding: 0 1.5rem;
}

.landing h1 {
  font-size: 2.5rem;
  margin: 0 0 0.75rem;
}

.landing-desc {
  font-size: 1.0625rem;
  color: var(--color-text-muted, rgba(0, 0, 0, 0.55));
  margin: 0 0 2rem;
}

.landing-actions {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  font-size: 0.9375rem;
}

.landing-actions a {
  text-decoration: none;
  color: var(--color-text-muted, rgba(0, 0, 0, 0.55));
}

.landing-actions a:hover {
  color: var(--color-primary, #0e7490);
}

.landing-primary {
  padding: 0.5rem 1.25rem;
  border-radius: 0.5rem;
  background-color: var(--color-primary, #0e7490);
  color: #fff !important;
}
</style>
