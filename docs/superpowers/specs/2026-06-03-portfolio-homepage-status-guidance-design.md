---
change: portfolio-homepage-status-guidance
archived-with: 2026-06-03-portfolio-homepage-status-guidance
status: final
---

# Portfolio Homepage Status Guidance Design

## Context

首页已有 hero 和五个内容入口。因为真实作品、探索和笔记仍在盘点中，首页需要更明确地解释当前版本状态，避免访客把诚实空状态理解成普通占位或未完成页面。

## Scope

- 在首页 hero 和入口卡片之间增加“当前阶段”说明。
- 说明档案入口已建立、真实内容正在核对、不会用虚构内容填充。
- 只新增轻量结构和样式，不改变路由、不添加真实内容。

## Design

在 `src/pages/index.astro` 中新增 `statusSteps` 数组，并渲染一个 `status-panel` 区块。区块使用一个标题、一段说明和三条短说明，让访客在进入各栏目之前先理解当前站点状态。

样式放在现有全局样式中，复用白色卡片、边框和 8px 圆角，不建立新的视觉系统。

## Verification

- `npm run build`
- 浏览器检查 `/`，确认阶段说明出现在 hero 下方、入口卡片上方，移动端文字不溢出。
