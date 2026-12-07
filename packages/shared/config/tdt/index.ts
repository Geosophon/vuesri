/**
 * 天地图 tk 的运行时默认值
 *
 * 组件库不内置任何 tk：内置值会被打进产物、也会随源码泄露。
 * 使用方可二选一：
 * - 给组件显式传 `token` prop；
 * - 应用启动时调用 `setDefaultTdtToken(tk)` 设置全局默认值（文档站即如此注入环境变量）。
 */
let defaultTdtToken = ''

export function setDefaultTdtToken (token: string) {
  defaultTdtToken = token
}

export function getDefaultTdtToken (): string {
  return defaultTdtToken
}
