import { errorAndExit, readJson, writeJson } from '@lib-env/shared'
import mri from 'mri'
import { docRoot } from '@lib-env/path'
import path from 'node:path'
import { createMd, createVue } from './temp'
import fsp from 'node:fs/promises'
import { camelize, capitalize } from 'vue'

type MriDataP = keyof typeof import(
  '../../../docs/renderer/crowdin/zh-CN/pages/component.json'
)

const componentJsonFile = path.resolve(
  docRoot,
  './renderer/crowdin/zh-CN/pages/component.json',
)

interface MriData {
  p: MriDataP // parent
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

const addCrowdinPageLink = async () => {
  const json = readJson(componentJsonFile)

  const whereAdd = json[mriData.p]
  if (!whereAdd) {
    return errorAndExit(new Error(`componentJson 中 找不到 p = ${mriData.p}  的键`))
  }

  whereAdd.children ||= []

  whereAdd.children.push({
    link: '/' + mriData.l,
    text: mriData.t,
  })

  writeJson(componentJsonFile, json, 2)
}

const addMdToDocs = async () => {
  const componentMdRoot = path.resolve(docRoot, './pages/zh-CN/component')

  try {
    await fsp.mkdir(componentMdRoot, { recursive: true })
  } catch {}

  const mdStr = createMd(mriData.t, mriData.l)

  const componentDir = path.resolve(componentMdRoot, mriData.l)
  await fsp.mkdir(componentDir, { recursive: true })

  await fsp.writeFile(
    path.resolve(componentDir, '+Page.md'),
    mdStr,
    { encoding: 'utf-8' },
  )
}

const addVueToExamples = async () => {
  const theExamplesPath = path.resolve(docRoot, `./examples/${mriData.l}`)
  await fsp.mkdir(theExamplesPath, { recursive: true })

  await fsp.writeFile(
    path.resolve(theExamplesPath, 'basic.vue'),
    createVue(),
    { encoding: 'utf-8' },
  )
}

const main = async () => {
  await addCrowdinPageLink()
  await addMdToDocs()
  await addVueToExamples()
  console.log(`[docs] component docs for ${mriData.l} generated`)
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
