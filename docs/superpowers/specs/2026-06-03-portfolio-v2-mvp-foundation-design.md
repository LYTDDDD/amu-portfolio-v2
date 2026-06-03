---
comet_change: portfolio-v2-mvp-foundation
role: technical-design
canonical_spec: openspec
status: archived
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
status: final
---

# 个人创作档案 MVP 基础技术设计

## 背景

本 change 为 Amu 的个人创作档案建立第一版技术基础。OpenSpec 规划包是需求真相来源。本设计只说明实现方式，不扩展需求范围。

第一轮目标是验证信息架构、内容模型、公开路由和无障碍基础。最终视觉语言、真实作品盘点、详情页和外部服务都留到后续独立 change。

## 已确认约束

- 页面语言采用中文单语。
- 首轮不迁移旧项目内容，只使用诚实空状态。
- 联系区域暂时显示“联系方式准备中”，不展示虚构邮箱。
- 不迁移旧项目的手账式 CSS、装饰资源或实现模式。
- 不使用 CMS、客户端状态管理或外部运行时服务。
- 视觉风格将在后续 change 中单独设计。

## 技术方案

采用静态 Astro 站点，在构建时读取结构化内容：

```text
src/
├── content.config.ts
├── content/
│   ├── work/
│   ├── explorations/
│   └── notes/
├── data/
│   └── profile.ts
├── layouts/
│   └── BaseLayout.astro
├── components/
│   ├── SiteNav.astro
│   ├── ArchiveList.astro
│   └── EmptyState.astro
└── pages/
    ├── index.astro
    ├── work.astro
    ├── explorations.astro
    ├── notes.astro
    └── about.astro
```

### 内容集合

使用 Astro 内容集合分别表示：

- `work`：精选作品。
- `explorations`：当前探索。
- `notes`：笔记。

每种条目只定义索引页所需的最小事实字段：

- `title`：标题。
- `summary`：简洁摘要。
- `date` 或 `status`：与条目类型匹配的日期或状态。

首轮允许集合为空。后续详情页需要的字段必须在真实内容盘点后追加，不提前猜测。

### 个人资料模块

使用 `src/data/profile.ts` 集中维护单例信息：

- 姓名与个人身份。
- 核心表达。
- 辅助表达。
- 简短个人介绍。
- 联系状态。

联系状态首轮呈现“联系方式准备中”。

### 页面与共享组件

`BaseLayout.astro` 负责文档元数据、共享导航、主要内容地标和联系信息。`SiteNav.astro` 提供主页、作品、探索、笔记和关于入口。

`ArchiveList.astro` 负责渲染档案条目列表；当集合为空时，使用 `EmptyState.astro` 显示真实、简洁的空状态。

公开路由：

- `/`：主页。
- `/work`：作品索引。
- `/explorations`：探索索引。
- `/notes`：笔记索引。
- `/about`：个人介绍。

### 主页结构

主页从上到下按照以下顺序呈现：

1. 身份与核心表达。
2. 精选作品。
3. 当前探索。
4. 个人介绍。
5. 笔记。
6. 联系方式。

每个主要区域都提供描述明确的后续入口。

## 无障碍基础

- 使用语义化页面地标和导航标记。
- 保证导航可以通过键盘访问。
- 为可交互链接提供清晰可见的焦点状态。
- 保持正文易读，并提供足够对比度。
- 保证移动端可用。
- 基础实现不依赖动效；后续添加动效时必须兼容减少动态效果偏好。

## 风险与应对

- **第一轮看起来较为朴素**：将它视为内容与路由验证，视觉语言放入后续独立 change。
- **schema 过早固化**：仅添加索引页确实需要的字段，详情字段等待真实内容盘点。
- **空状态让页面显得稀疏**：首轮接受稀疏，公开发布前再准备少量真实条目。
- **过早并行导致共享文件冲突**：基础 change 先串行完成共享布局与内容模型；边界稳定后再评估多 agent 拆分。

## 验证策略

1. 执行 Astro 生产构建。
2. 检查 `/`、`/work`、`/explorations`、`/notes` 和 `/about` 均可访问。
3. 在桌面端和移动端检查主页区域顺序与基础可读性。
4. 使用键盘遍历共享导航，确认焦点状态可见。
5. 确认三个档案区域在无内容时展示诚实空状态。
6. 确认实现没有导入旧项目样式、装饰资源或外部运行时服务。

## 实施顺序

1. 建立内容集合 schema 和个人资料模块。
2. 建立共享布局、导航、列表组件与空状态组件。
3. 建立五个公开路由。
4. 执行构建、浏览器和键盘验证。

## 后续 change

本 change 完成后，优先开启独立的真实内容盘点与视觉方向 change。详情页、作品叙事、视觉系统和多 agent 并行策略都应基于真实内容与稳定边界再决定。
