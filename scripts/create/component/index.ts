import mri from 'mri'
import fsp from 'node:fs/promises'
import path from 'node:path'
import { pkgsComponentsDir } from '@lib-env/path'
import { camelize, capitalize } from 'vue'
import { createCtxStr, createIndexStr, createTypesStr, createVueStr } from './temp'

interface MriData {
  name: string // aaa-bbb
}

const argv = process.argv.slice(2)
const mriData = mri<MriData>(argv)
const componentPath = path.resolve(pkgsComponentsDir, mriData.name)
const srcPath = path.resolve(componentPath, './src')

// aaa-bbb => AaaBbb
const capName = capitalize(camelize(mriData.name))

const main = async () => {
  await fsp.mkdir(srcPath, { recursive: true })

  await Promise.all([
    fsp.appendFile(
      path.resolve(componentPath, './index.ts'),
      createIndexStr(capName),
    ),
    fsp.appendFile(
      path.resolve(srcPath, './types.ts'),
      createTypesStr(),
    ),
    fsp.appendFile(
      path.resolve(srcPath, './index.vue'),
      createVueStr(capName),
    ),
    fsp.appendFile(
      path.resolve(srcPath, './ctx.ts'),
      createCtxStr(),
    ),
  ])

  console.log(`[create] component ${mriData.name} created at ${componentPath}`)
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
