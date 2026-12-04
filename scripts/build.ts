import { spawnSync } from 'node:child_process'
import fs from 'node:fs/promises'
import fsSync from 'node:fs'
import path from 'node:path'
import { distDir, distTypesDir, workRoot } from '@lib-env/path'
import { LIB_ALIAS, LIB_NAME } from '@lib-env/build-constants'

/**
 * 库构建编排
 *
 * 迁移前由 gulp + scripts/build/*.ts 串起来，现在换成纯 node 脚本：
 *   1. 清理 dist
 *   2. 并行跑各包的 vite build
 *   3. vue-tsc 产出 d.ts（替代原 ts-morph）
 *   4. 把 d.ts 归位到 dist，并还原内部别名
 *   5. 合并组件样式到 dist/index.css
 *   6. 同步 README / LICENSE
 */

const step = async (name: string, task: () => Promise<unknown> | unknown) => {
  const start = Date.now()
  console.log(`\n[build] ${name}`)
  await task()
  console.log(`[build] ${name} done in ${Date.now() - start}ms`)
}

const exec = (command: string, options: { allowFailure?: boolean } = {}) => {
  const result = spawnSync(command, {
    cwd: workRoot,
    stdio: 'inherit',
    shell: true,
  })

  if (result.status !== 0 && !options.allowFailure) {
    throw new Error(`command failed (${result.status}): ${command}`)
  }

  return result.status ?? 1
}

const clearDist = () => fs.rm(distDir, { recursive: true, force: true })

/** 各包 vite build，pnpm --parallel 保持迁移前的并行行为 */
const buildPackages = () => {
  const status = exec('pnpm run --filter "./packages/**" --parallel build')
  if (status !== 0) {
    throw new Error('packages build failed')
  }
}

/** 类型声明：vue-tsc 替代 ts-morph；历史遗留类型错误默认只告警，TYPES_STRICT=1 时阻断 */
const buildTypes = () => {
  const strict = process.env.TYPES_STRICT === '1'
  const status = exec('pnpm exec vue-tsc -p tsconfig.build.json', {
    allowFailure: !strict,
  })
  if (status !== 0) {
    console.warn('[build] vue-tsc 报告了类型错误，已按非严格模式继续；设置 TYPES_STRICT=1 可阻断')
  }
}

const exists = (target: string) => fsSync.existsSync(target)

/** 把 dist/types/packages/<pkg> 归位到 dist/<pkg>，entry 的入口声明提到 dist 根 */
const moveTypes = async () => {
  if (!exists(distTypesDir)) {
    console.warn('[build] 未生成 dist/types，跳过类型归位')
    return
  }

  const typesPackagesDir = path.join(distTypesDir, 'packages')

  if (exists(typesPackagesDir)) {
    const dirs = await fs.readdir(typesPackagesDir, { withFileTypes: true })

    for (const dir of dirs) {
      if (!dir.isDirectory()) continue

      const from = path.join(typesPackagesDir, dir.name)
      const to = path.join(distDir, dir.name)

      if (dir.name === 'entry') {
        // entry 的声明平铺到 dist 根：index.d.ts
        await fs.cp(from, distDir, { recursive: true })
        continue
      }

      await fs.cp(from, to, { recursive: true })
    }
  }

  await fs.rm(distTypesDir, { recursive: true, force: true })

  // 还原内部别名 @vuesri-core -> @vuesri/core
  for await (const file of walk(distDir)) {
    if (!file.endsWith('.d.ts')) continue
    const content = await fs.readFile(file, 'utf8')
    if (!content.includes(LIB_ALIAS)) continue
    await fs.writeFile(file, content.replaceAll(LIB_ALIAS, LIB_NAME), 'utf8')
  }
}

async function * walk (dir: string): AsyncGenerator<string> {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      yield * walk(full)
    } else {
      yield full
    }
  }
}

/** 合并组件样式到 dist/index.css（对应迁移前的 merge-css-to-dist） */
const mergeCss = async () => {
  const outFile = path.join(distDir, 'index.css')
  const cssFiles: string[] = []
  for await (const file of walk(distDir)) {
    if (file.endsWith('.css') && path.resolve(file) !== outFile) {
      cssFiles.push(file)
    }
  }

  if (!cssFiles.length) {
    console.log('[build] 没有找到需要合并的样式')
    return
  }
  cssFiles.sort()
  const merged = cssFiles
    .map(file => {
      const rel = path.relative(distDir, file).replaceAll('\\', '/')
      const content = fsSync.readFileSync(file, 'utf8').trim()
      return `/* ${rel} */\n${content}`
    })
    .join('\n\n')

  await fs.writeFile(path.join(distDir, 'index.css'), `${merged}\n`, 'utf8')
  console.log(`[build] 合并 ${cssFiles.length} 个样式文件 -> dist/index.css`)
}

/** 同步 README / LICENSE（对应迁移前的 copy-files） */
const copyFiles = async () => {
  for (const file of ['README.md', 'LICENSE']) {
    const from = path.join(workRoot, file)
    if (!exists(from)) continue
    await fs.cp(from, path.join(distDir, file))
  }
}

const main = async () => {
  await step('clear dist', clearDist)
  await step('build packages', buildPackages)
  await step('build types', buildTypes)
  await step('move types', moveTypes)
  await step('merge css', mergeCss)
  await step('copy files', copyFiles)
  console.log('\n[build] all done')
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
