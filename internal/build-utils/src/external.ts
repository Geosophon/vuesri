import { LIB_ALIAS, LIB_NAME } from '@lib-env/build-constants'

/**
 * 打包外部依赖
 *
 * 与迁移前 `@lib-env/build-constants` 中的 `libExternal` 保持完全一致，
 * 避免本次重构改变产物内容（例如 `ol` / `mapbox-gl` 目前仍会被打进包里，
 * 属于历史遗留，另行处理）。
 */
export const external: (string | RegExp)[] = [
  'vue',
  /^@vunk\/core/,
  /^@arcgis\/core/,
  new RegExp(`^${LIB_NAME}`),
  new RegExp(`^${LIB_ALIAS}`),
]
