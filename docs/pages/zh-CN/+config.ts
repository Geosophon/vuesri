import { defineDocsPageConfig } from 'vike-vue-content/docs'

export default defineDocsPageConfig({
  collection: 'zh-CN',
  contentDir: 'content',
  demosDir: 'demos',
  // 框架的搜索索引会把全部页面章节内联进每个页面的 `vike_pageContext`
  // （60+ 页面时单页 HTML 约 8 MB），这里先关掉以保持与迁移前一致的体积；
  // 开启方式见 PR 说明。
  searchIndex: false,
  lang: 'zh-CN',
})