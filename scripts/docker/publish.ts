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

  // 私有 registry 地址不写进仓库：发布时用 DOCKER_REGISTRY 传入（形如 host:port）
  const registry = process.env.DOCKER_REGISTRY
  if (!registry) {
    throw new Error('缺少环境变量 DOCKER_REGISTRY，例如 DOCKER_REGISTRY=<host:port> tsx scripts/docker/publish.ts -v <tag>')
  }
  const image = `${registry}/snapshot/zz-platform-config:${tag}`

  exec(`docker build -t zz-platform-config:${tag} .`)
  exec(`docker tag zz-platform-config:${tag} ${image}`)
  exec(`docker push ${image}`)
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
