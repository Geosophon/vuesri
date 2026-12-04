import type { Plugin } from 'vite'
import { LIB_ALIAS, LIB_NAME } from '@lib-env/build-constants'

/**
 * 把产物里的内部别名还原成对外包名
 *
 * 源码内部统一使用 `@vuesri-core/*` 引用 workspace 包，产物中要变成 `@vuesri/core/*`。
 * 迁移前这一步由 rollup 的 `output.paths`（`fixPath`）完成，这里等价实现。
 */
export const replaceLibAlias = (): Plugin => ({
  name: 'vuesri:replace-lib-alias',
  generateBundle (_options, bundle) {
    for (const file of Object.values(bundle)) {
      if (file.type === 'chunk') {
        file.code = file.code.replaceAll(LIB_ALIAS, LIB_NAME)
      }
    }
  },
})
