## Why

当前导航可以进入五个主要路由，但没有标记当前所在页面。访客在作品、探索、笔记和关于之间切换时，需要一个清晰但不抢眼的当前页提示。

## What Changes

- 为共享导航增加当前页识别。
- 当前页链接提供可见样式，并设置 `aria-current="page"`。
- 保持现有五个路由、中文单语和基础视觉风格不变。

## Capabilities

### Modified Capabilities

- `public-site-structure`: 共享导航继续提供主要路由入口，并增强当前页可识别性。

## Impact

- 预计修改 `src/components/SiteNav.astro` 和共享样式。
- 不新增内容、不迁移旧项目、不引入依赖。
