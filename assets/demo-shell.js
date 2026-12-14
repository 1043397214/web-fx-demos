/** 统一 Demo 页壳：注入导航与工具栏样式依赖由 shared.css 提供 */
export function mountNav({ domain, category, sub, home = '../../../../index.html' }) {
  // no-op helper kept for future; pages currently inline nav
  return { domain, category, sub, home };
}
