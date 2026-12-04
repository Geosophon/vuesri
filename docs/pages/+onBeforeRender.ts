import fs from 'node:fs/promises'
import path from 'node:path'
import type { PageContextServer } from 'vike/types'

type DocsData = {
  page?: { id?: string } | null
  parsedSources?: Record<string, unknown>
}

/**
 * `vike-vue-content` 的 `data()` 会把 `demosDir` 下**全部**示例文件做一次 shiki 高亮，
 * 再塞进每个页面的 `pageContext.data.parsedSources`。vuesri 有一百多个示例，
 * 这会让每个页面的 HTML 膨胀到 8 MB 左右。
 *
 * 这里在渲染前裁掉当前页面没引用到的示例：只保留 markdown 里
 * `:::demo{preview="..."}` 指向的文件。上游若改为按需解析，本文件可删。
 */
export async function onBeforeRender (pageContext: PageContextServer) {
  const data = pageContext.data as DocsData
  const id = data?.page?.id
  if (!id || !data.parsedSources) return

  const markdown = await fs
    .readFile(path.join(process.cwd(), 'content', id), 'utf8')
    .catch(() => '')

  const previews = new Set<string>()
  for (const match of markdown.matchAll(/:::demo\{preview="([^"]+)"/g)) {
    previews.add(match[1])
  }

  const parsedSources: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(data.parsedSources)) {
    if (previews.has(key)) parsedSources[key] = value
  }

  data.parsedSources = parsedSources
}
