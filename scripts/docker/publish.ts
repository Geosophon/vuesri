import { spawnSync } from 'node:child_process'
import { workRoot } from '@lib-env/path'
import mri from 'mri'

/**
 * 构建并推送 docker 镜像
 * 用法: tsx scripts/docker/publish.ts -v <tag>
 */
interface MriData {
  v: string
}

const argv = process.argv.slice(2)
const mriData = mri<MriData>(argv)
if (!mriData.v) {
  mriData.v = 'latest'
}

const exec = (command: string) => {
  const result = spawnSync(command, {
    cwd: workRoot,
    stdio: 'inherit',
    shell: true,
  })
  if (result.status !== 0) {
    throw new Error(`command failed (${result.status}): ${command}`)
  }
}

const main = async () => {
  const tag = mriData.v

  exec(`docker build -t zz-platform-config:${tag} .`)
  exec(`docker tag zz-platform-config:${tag} t1.zjsophon.com:58088/snapshot/zz-platform-config:${tag}`)
  exec(`docker push t1.zjsophon.com:58088/snapshot/zz-platform-config:${tag}`)
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
