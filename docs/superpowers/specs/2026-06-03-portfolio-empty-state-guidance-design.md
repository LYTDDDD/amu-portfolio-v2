---
change: portfolio-empty-state-guidance
archived-with: 2026-06-03-portfolio-empty-state-guidance
status: final
---

# Portfolio Empty State Guidance Design

## Context

当前 `/work`、`/explorations`、`/notes` 已能在没有真实内容时显示诚实空状态。下一步要让这些空状态更有信息量：访客不只看到“正在准备”，还应理解真实内容会经过事实、素材和公开范围确认后再进入页面。

## Scope

- 扩展现有 `EmptyState` 组件，支持可选说明列表。
- 更新三个档案索引页的空状态文案。
- 不添加真实作品、探索或笔记。
- 不修改旧项目 `myindex`，不导入旧样式或素材。

## Design

`EmptyState` 增加可选 `items?: string[]` 属性。当调用方传入条目时，组件在主说明下方渲染一个短列表；未传入时保持当前输出不变。

三个档案页各自传入 3 条准备说明：

- `/work`: 真实项目、素材证据、公开范围。
- `/explorations`: 实验问题、过程记录、阶段结论。
- `/notes`: 主题整理、事实核对、公开表达。

## Verification

- `npm run build`
- 浏览器检查 `/work`、`/explorations`、`/notes`，确认仍为空状态、没有虚构内容、说明更清晰。
