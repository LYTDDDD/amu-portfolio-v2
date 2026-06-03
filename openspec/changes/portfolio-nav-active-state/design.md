## Context

`SiteNav.astro` 目前只渲染静态链接。Astro 页面可以通过 `Astro.url.pathname` 获取当前路径，因此无需新增路由配置或客户端脚本。

## Goals / Non-Goals

**Goals:**
- 当前页导航链接视觉上可识别。
- 当前页导航链接包含 `aria-current="page"`。
- 首页 `/` 和内部路由都能正确匹配。

**Non-Goals:**
- 不改变导航结构。
- 不新增下拉菜单、面包屑或移动端菜单。
- 不做最终视觉系统。

## Approach

在 `SiteNav.astro` 中根据 `Astro.url.pathname` 判断每个链接是否当前页。当前页链接增加 class 和 `aria-current` 属性。共享 CSS 为当前页添加轻量强调样式，复用现有色彩变量。

## Verification

- `npm run build`
- 检查生成后的 `/` 与 `/about` HTML：对应导航链接包含 `aria-current="page"`。
