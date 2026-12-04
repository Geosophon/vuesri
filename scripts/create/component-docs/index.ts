import { errorAndExit } from '@lib-env/shared'
import mri from 'mri'
import { docRoot } from '@lib-env/path'
import path from 'node:path'
import { createMd, createVue } from './temp'
import fsp from 'node:fs/promises'
import { camelize, capitalize } from 'vue'

interface MriData {
  p?: string // parent（保留参数兼容，导航由 content 目录结构决定）
  l: string // link aaa-bbb
  t: string // text AaaBbb
}

const argv = process.argv.slice(2)
const mriData = mri<MriData>(argv)
if (!mriData.l) {
  errorAndExit(new Error('请输入 link 和 title 作为参数'))
}

if (!mriData.t) {
  mriData.t = capitalize(camelize(mriData.l))
}

const addMdToContent = async () => {
  const componentMdRoot = path.resolve(docRoot, './content/zh-CN/component')

  await fsp.mkdir(componentMdRoot, { recursive: true })

  await fsp.writeFile(
    path.resolve(componentMdRoot, `${mriData.l}.md`),
    createMd(mriData.t, mriData.l),
    { encoding: 'utf-8' },
  )
}

const addVueToDemos = async () => {
  const theDemosPath = path.resolve(docRoot, `./demos/${mriData.l}`)
  await fsp.mkdir(theDemosPath, { recursive: true })

  await fsp.writeFile(
    path.resolve(theDemosPath, 'basic.vue'),
    createVue(),
    { encoding: 'utf-8' },
  )
}

const main = async () => {
  await addMdToContent()
  await addVueToDemos()
  console.log(`[docs] component docs for ${mriData.l} generated`)
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
