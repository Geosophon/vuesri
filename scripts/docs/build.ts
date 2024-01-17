import { series } from 'gulp'
import { run, taskWithName } from '@lib-env/shared'
import copyFiles from './copy-files'
export default series(

  taskWithName('build docs', async () => run(
    'pnpm run -C docs build',
  )),
  

  copyFiles,
  
)
