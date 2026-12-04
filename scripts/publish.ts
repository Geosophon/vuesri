import { spawnSync } from 'node:child_process'
import fsp from 'node:fs/promises'
import path from 'node:path'
import { entryPackage, distDir } from '@lib-env/path'
import { readJson, writeJson } from '@lib-env/shared'

/**
 * 生成 dist/package.json 并发布到 npm
 */
const main = async () => {
  const distPkgFile = path.resolve(distDir, './package.json')

  await fsp.cp(entryPackage, distPkgFile)

  const jsonObj = readJson(distPkgFile) as { module: string, main: string }
  jsonObj.module = 'index.esm.js'
  jsonObj.main = 'index.esm.js'

  await writeJson(distPkgFile, jsonObj, 2)

  const result = spawnSync(
    'npm publish --registry https://registry.npmjs.org --access public',
    { cwd: distDir, stdio: 'inherit', shell: true },
  )

  if (result.status !== 0) {
    throw new Error(`npm publish failed (${result.status})`)
  }
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
