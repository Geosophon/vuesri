import fsp from 'node:fs/promises'
import path from 'node:path'
import { appRootDirs, workRoot } from '@lib-env/path'

/**
 * 把 @arcgis/core 的 assets 拷贝到各 app 的 public/Esri
 */
const assetsDir = path.resolve(workRoot, './node_modules/@arcgis/core/assets')

const main = async () => {
  for (const appRoot of appRootDirs) {
    const appPublicDir = path.resolve(appRoot, 'public')
    const target = path.resolve(appPublicDir, 'Esri')

    await fsp.rm(target, { recursive: true, force: true })
    await fsp.cp(assetsDir, target, { recursive: true })

    console.log(`[app] arcgis assets -> ${target}`)
  }
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
