import path from 'node:path'
import { pathToFileURL } from 'node:url'
import type { PackageBuildOptions } from '@lib-env/build-utils'
import { buildPackage } from '@lib-env/build-utils'

/**
 * 打包单个 package
 *
 * 约定：每个 package 根目录下的 `build.config.ts` 声明入口与产物位置，
 * 由这里加载并逐入口调用 vite build。
 */
const CONFIG_NAME = 'build.config.ts'

const main = async () => {
  const root = process.cwd()
  const configFile = path.resolve(root, CONFIG_NAME)

  const mod = await import(pathToFileURL(configFile).href) as {
    default: PackageBuildOptions
  }

  const options = mod.default

  if (!options) {
    throw new Error(`${configFile} 没有默认导出`)
  }

  const entries = await buildPackage(options)
  console.log(`[build] ${path.basename(root)}: ${entries.length} entries done`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
