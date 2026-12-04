import fsp from 'node:fs/promises'
import path from 'node:path'
import { workRoot, docRoot } from '@lib-env/path'

/**
 * 把 @arcgis/core 的 assets 拷贝到 docs/public/Esri
 * （替换迁移前 gulp 的 src/dest 任务）
 */
const inputAssets = path.resolve(workRoot, './node_modules/@arcgis/core/assets')
const outputAssets = path.resolve(docRoot, './public/Esri')

const main = async () => {
  await fsp.rm(outputAssets, { recursive: true, force: true })
  await fsp.cp(inputAssets, outputAssets, { recursive: true })
  console.log(`[docs] arcgis assets -> ${outputAssets}`)
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
