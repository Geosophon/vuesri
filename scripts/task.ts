import fs from 'node:fs/promises'
import path from 'node:path'
import glob from 'fast-glob'
import { docRoot } from '@lib-env/path'

/**
 * 把 docs/component-md/*.md 迁移到 docs/pages/zh-CN/component/<name>/+Page.md
 */
const main = async () => {
  const files = await glob('./component-md/*.md', {
    cwd: docRoot,
    absolute: true,
  })

  const pagesDir = path.resolve(docRoot, './pages/zh-CN/component')

  for (const file of files) {
    const filename = path.basename(file, '.md')
    const pageFile = path.resolve(pagesDir, `./${filename}/+Page.md`)

    await fs.mkdir(path.dirname(pageFile), { recursive: true })

    const filecontent = await fs.readFile(file, { encoding: 'utf-8' })
    await fs.writeFile(pageFile, filecontent, { encoding: 'utf-8' })

    console.log(`[task] ${filename} -> ${pageFile}`)
  }
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
