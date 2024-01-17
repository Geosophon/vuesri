import { series } from 'gulp'
import { run, taskWithName } from '@lib-env/shared'
import clearDist from './clear-dist'
import toDistType from './to-dist-type'
import mergeCssToDist from './merge-css-to-dist'
import copyFiles from './copy-files'
export default series(

  clearDist,

  // 并行打包 packages 下的内容
  taskWithName('buildPackages', async () => run('pnpm run --filter "./packages/**" --parallel build')),
  
  toDistType,
  mergeCssToDist,
  copyFiles,
  
)
