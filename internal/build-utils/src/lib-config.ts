import path from 'node:path'
import glob from 'fast-glob'
import { build as viteBuild } from 'vite'
import type { PluginOption, UserConfig } from 'vite'
import { external as defaultExternal } from './external'
import { replaceLibAlias } from './plugins'

export interface PackageBuildOptions {
  /** 包根目录，entries 的相对基准 */
  root: string
  /** 产物根目录 */
  outDir: string
  /** 入口 glob（相对 root），支持目录前缀通配 */
  entries: string | string[]
  /** 额外的忽略规则 */
  ignore?: string[]
  /**
   * 入口名 -> 产物文件名，默认 `<basename>.js`
   *
   * 产物目录始终是 `outDir/<入口所在目录>`，与入口源码目录一一对应。
   */
  fileName?: (entryName: string) => string
  /** 追加的 external，默认规则见 ./external */
  external?: (string | RegExp)[]
  /** 追加插件，通常是 [vue(), vueJsx()] */
  plugins?: PluginOption[]
  /** 单入口样式产物名（不含扩展名），默认 `index` */
  cssFileName?: string
  /** 并发构建数，默认 6 */
  concurrency?: number
}

const IGNORE = [
  'node_modules',
  '**/node_modules/**',
  '**/__tests__/**',
  'build.config.ts',
  'vite.config.ts',
]

const stripExt = (file: string) => file.replace(/\.(ts|tsx|js|jsx)$/, '')

/**
 * 收集入口，键为去掉扩展名的相对路径
 */
export const resolveEntries = (
  root: string,
  entries: string | string[],
  ignore: string[] = [],
) => {
  const patterns = Array.isArray(entries) ? entries : [entries]
  const files = glob.sync(patterns, {
    cwd: root,
    onlyFiles: true,
    ignore: [...IGNORE, ...ignore],
  })

  return Object.fromEntries(
    files
      .sort()
      .map(file => [stripExt(file), path.resolve(root, file)]),
  )
}

/**
 * 单入口构建配置
 *
 * 每个入口单独 build，产物是自包含的单文件 bundle（`inlineDynamicImports`），
 * 与迁移前 `rollupComponents` / `rollupFile` 的逐文件打包行为保持一致：
 * 不会在产物根目录生成 `chunk-xxx.js` 之类的共享分片。
 */
const createEntryConfig = (
  options: PackageBuildOptions,
  entryName: string,
  entryFile: string,
): UserConfig => {
  const {
    root,
    outDir,
    fileName = name => `${name}.js`,
    external = [],
    plugins = [],
    cssFileName = 'index',
  } = options

  const entryDir = path.dirname(entryName)
  const outputDir = path.resolve(outDir, entryDir)

  return {
    root,
    logLevel: 'warn',
    build: {
      target: 'esnext',
      outDir: outputDir,
      emptyOutDir: false,
      minify: false,
      sourcemap: false,
      reportCompressedSize: false,
      copyPublicDir: false,
      lib: {
        entry: entryFile,
        formats: ['es'],
        fileName: () => fileName(path.basename(entryName)),
        cssFileName,
      },
      rollupOptions: {
        external: [...defaultExternal, ...external],
        output: {
          exports: 'auto',
          inlineDynamicImports: true,
        },
      },
    },
    plugins: [
      ...plugins,
      replaceLibAlias(),
    ],
  }
}

const withConcurrency = async <T> (
  items: T[],
  limit: number,
  handler: (item: T) => Promise<void>,
) => {
  const queue = [...items]
  const workers = Array.from({ length: Math.min(limit, queue.length) }, async () => {
    let item = queue.shift()
    while (item !== undefined) {
      await handler(item)
      item = queue.shift()
    }
  })
  await Promise.all(workers)
}

/**
 * 逐入口打包一个 package
 */
export const buildPackage = async (options: PackageBuildOptions) => {
  const { root, outDir, concurrency = 6 } = options
  const entries = resolveEntries(root, options.entries, options.ignore)
  const entryNames = Object.keys(entries)

  if (!entryNames.length) {
    throw new Error(`[build] no entry matched in ${root}`)
  }

  const startedAt = Date.now()
  await withConcurrency(entryNames, concurrency, async (entryName) => {
    await viteBuild(createEntryConfig(options, entryName, entries[entryName]))
  })

  // eslint-disable-next-line no-console
  console.log(
    `[build] ${path.basename(root)}: ${entryNames.length} entries in ${Date.now() - startedAt}ms -> ${outDir}`,
  )

  return entryNames
}

/**
 * 声明式配置入口，仅用于类型收敛
 */
export const definePackageBuild = (options: PackageBuildOptions) => options
