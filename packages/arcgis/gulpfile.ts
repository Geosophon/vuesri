import { series } from 'gulp'
import path from 'path'
import glob from 'fast-glob'
import { distDir } from '@lib-env/path'
import { taskWithName } from '@lib-env/shared'
import { filePathIgnore, hasArcgisExternalRule } from '@lib-env/build-constants'
import { genTypes, rollupFile } from '@lib-env/build-utils'


const getOutputFile = (filePath: string) => path.resolve(
  distDir, 
  `arcgis/${
    path
      .relative(path.resolve(__dirname), filePath)
      .replace('.ts', '.js')
  }`,
)
const buildFile = '**/index.ts'

export default series(

  taskWithName('bundleArcgisApi', async () => {

    const filePaths = await glob(buildFile, {
      cwd: path.resolve(__dirname, './'),
      onlyFiles: true,
      absolute: true,
      ignore: filePathIgnore,
    })

    if (hasArcgisExternalRule) {
      
      filePaths.forEach(item => {
        rollupFile({
          inputFile: item,
          outputFile: getOutputFile(item),
          format: 'esm',
        })
      })
  
    } else {

      rollupFile({
        inputFile: filePaths,
        outputDir: path.resolve(distDir, 'arcgis'),
        format: 'esm',
        multi: true,
      })
    }


  }),

  taskWithName('genSharedTypes', async () => {
    genTypes({
      filesRoot: path.resolve(__dirname),
      source: buildFile,
    })
  }),

)
