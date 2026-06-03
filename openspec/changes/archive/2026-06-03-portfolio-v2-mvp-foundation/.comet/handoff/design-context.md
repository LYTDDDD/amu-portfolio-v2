# Comet Design Handoff

- Change: portfolio-v2-mvp-foundation
- Phase: design
- Mode: compact
- Context hash: a5d1eb85e788cd1722d2c0a7ce71073633308055d29fa34a7daf0287fbe97a78

Generated-by: comet-handoff.sh

OpenSpec remains the canonical capability spec. This handoff is a deterministic, source-traceable context pack, not an agent-authored summary.

## openspec/changes/portfolio-v2-mvp-foundation/proposal.md

- Source: openspec/changes/portfolio-v2-mvp-foundation/proposal.md
- Lines: 1-36
- SHA256: 589ec9b898d9c458e7492c48657aac3f12b9333d779795110ae26c08a4a6ace0

```md
## 为什么

在开始视觉设计之前，这次干净重启需要一个小而可靠的基础。访客应当能够理解 Amu 创造了什么、正在探索什么，以及为什么值得关注他的持续进步，同时不继承旧项目的视觉复杂度。

## 变更内容

- 为主页、作品、探索、笔记和关于页面建立公开信息架构。
- 定义主页内容顺序：优先展示精选作品、当前探索、个人背景、笔记和联系方式。
- 为精选作品、探索、笔记、个人资料和联系方式引入可维护的内容模型。
- 添加路由骨架和无障碍基础导航，确保每个公开区域都可访问。
- 第一轮实现刻意保持朴素，视觉方向将在单独的 change 中确认。

### 非目标

- 不迁移旧项目的手账式 CSS、装饰资源或视觉债务。
- 不确定最终视觉系统、字体、动效或响应式构图。
- 不添加 CMS、搜索、筛选、分析服务或外部服务。
- 不尝试撰写完整案例，也不准备生产级媒体素材。

## 能力

### 新增能力

- `homepage-orientation`：呈现个人品牌主张和有优先级的入口，让访客快速理解从哪里开始。
- `public-site-structure`：为作品、探索、笔记、关于和联系信息提供可访问的公开路由与基础导航。
- `portfolio-content-model`：将精选作品、探索、笔记、个人资料和联系方式表示为可维护的结构化内容。

### 修改能力

无。

## 影响范围

- 影响 Astro 源码结构、公开路由、共享基础布局、导航、内容集合配置和初始内容。
- 不需要 API、外部服务或额外运行时依赖。
- 为后续视觉设计和项目叙事 change 建立稳定的内容与路由基础。
```

## openspec/changes/portfolio-v2-mvp-foundation/design.md

- Source: openspec/changes/portfolio-v2-mvp-foundation/design.md
- Lines: 1-73
- SHA256: 730504688a422b54d9053b329b83dd627d0938c0740ccd5c8f244406d0cec429

```md
## 背景

这是 Amu 个人创作档案的一次干净 Astro 重启。旧项目不会作为布局、样式或装饰资源的迁移来源。第一轮实现需要建立稳定的内容与路由基础，使后续视觉设计可以在其上继续发展，同时避免混合结构决策与风格决策。

## 目标 / 非目标

**目标：**

- 提供精简的公开路由结构，以及共享的语义化布局和导航。
- 让主页清晰传达个人品牌主张和内容优先级。
- 让已撰写内容保持类型明确、便于维护。
- 在早期构建期间，允许空白或尚未完善的内容区域如实呈现。
- 在视觉细化前建立无障碍基础。

**非目标：**

- 确定字体、颜色、动效、响应式构图或标志性视觉系统。
- 构建详情页、CMS、搜索、筛选、分析服务或外部集成。
- 迁移旧项目的样式、资源或实现模式。
- 把虚构的案例细节或占位声明当作真实作品发布。

## 决策

### 使用静态 Astro 信息架构

为 `/`、`/work`、`/explorations`、`/notes` 和 `/about` 创建公开索引路由。使用共享基础布局承载文档结构、导航和联系信息。在构建时加载内容。

**原因：** MVP 是公开档案，而不是交互式应用。静态页面让基础结构易于检查、构建和扩展。

**考虑过的替代方案：** 客户端应用或 CMS 驱动的网站。两者都不是验证内容结构所必需的，因此不采用。

### 第一层路由保持浅层结构

第一个 change 提供清晰的索引页和主页入口。详情页推迟到真实项目与笔记内容完成盘点之后。

**原因：** 在理解现有素材之前添加详情模板，会鼓励占位内容和过早的布局决策。

**考虑过的替代方案：** 立即添加动态详情路由。该方案推迟到后续聚焦叙事的 change。

### 将档案集合与个人资料分离

为作品、探索和笔记定义结构化集合。个人资料与联系方式保存在一个小型中央数据模块中，因为它们是网站的单例信息，而不是档案条目。

**原因：** 这种分离方式符合各类内容的维护方式，也让 schema 保持精简。

**考虑过的替代方案：** 把所有内容存入一个通用集合。该方案会模糊语义并增加条件渲染，因此不采用。

### 优先使用诚实空状态，而不是虚构示例

在准备真实内容期间，每个档案区域都可以显示简洁的空状态。初始内容必须明确基于事实。

**原因：** 网站应当成为判断力和进步的证据。虚构作品集声明会损害这一目标。

### 先建立语义结构，再进行视觉设计

使用语义化地标、描述性链接标签、键盘可访问导航、清晰可见的焦点状态，以及兼容减少动态效果偏好的基础实现。本 change 中的样式刻意保持最小。

**原因：** 无障碍和信息层级属于结构性决策。标志性视觉方向应当放在后续经过审核的 change 中。

## 风险 / 权衡

- **第一轮构建看起来可能尚未完成** -> 将它视为内容与路由验证，之后再开启独立的视觉设计 change。
- **在内容盘点前，schema 可能变得过于僵化** -> 只要求索引页需要的字段，后续基于证据添加可选字段。
- **推迟详情页会限制叙事深度** -> 审核真实作品条目和叙事需求后再添加详情页。
- **空状态可能让网站显得稀疏** -> 只在内容尚未准备好时使用，并在发布前优先准备少量真实条目。

## 迁移计划

这是一个全新项目，不需要迁移旧代码或旧内容。逐步实现基础结构，并在路由与内容结构就位后使用 Astro 构建进行验证。

## 开放问题

- 第一次公开发布前，应当准备哪些真实作品、探索和笔记？
```

## openspec/changes/portfolio-v2-mvp-foundation/tasks.md

- Source: openspec/changes/portfolio-v2-mvp-foundation/tasks.md
- Lines: 1-25
- SHA256: 521cab3f8215b130cf01e73d62cea0b8daba87e8282dbacac5bd6b65c1c14c57

```md
## 1. 内容基础

- [ ] 1.1 为作品、探索和笔记定义最小结构化内容 schema，包含档案索引页所需的事实字段。
- [ ] 1.2 添加中央个人资料与联系信息数据源，用于维护个人介绍、辅助表达和联系入口。
- [ ] 1.3 在已有事实的情况下添加真实初始内容；尚未准备好的区域使用简洁的空状态文案。

## 2. 共享公开布局

- [ ] 2.1 创建共享语义化页面布局，包含文档元数据、主要内容地标和联系信息。
- [ ] 2.2 为主页、作品、探索、笔记和关于页面添加共享导航，使用描述性标签，支持键盘访问，并提供清晰可见的焦点状态。
- [ ] 2.3 只添加保证内容易读、结构清晰、移动端可用和兼容减少动态效果偏好所需的最小基础样式。

## 3. 公开路由

- [ ] 3.1 按照已确认的顺序构建主页：精选作品、当前探索、个人介绍、笔记和联系方式。
- [ ] 3.2 构建 `/work`、`/explorations` 和 `/notes` 索引路由，展示已撰写条目或诚实空状态。
- [ ] 3.3 基于中央个人资料数据源构建 `/about`。
- [ ] 3.4 确认主页入口和共享导航可以访问所有公开路由，不会遇到缺失页面。

## 4. 验证

- [ ] 4.1 执行 Astro 生产构建，解决本 change 引入的所有构建错误。
- [ ] 4.2 在本地浏览器中检查移动端和桌面端尺寸下的公开路由。
- [ ] 4.3 验证键盘导航、清晰可见的焦点状态、语义化地标和诚实空状态。
- [ ] 4.4 确认基础实现没有导入旧手账样式、装饰资源或外部运行时服务。
```

## openspec/changes/portfolio-v2-mvp-foundation/specs/homepage-orientation/spec.md

- Source: openspec/changes/portfolio-v2-mvp-foundation/specs/homepage-orientation/spec.md
- Lines: 1-22
- SHA256: 9a5bad2256ded42c41e50b5b444f1a8f5eb98f576022dbca1ab92e678fad4b22

```md
## ADDED Requirements

### Requirement: 主页传达个人创作档案主张
主页 SHALL 呈现 Amu 的身份、个人创作档案主张，以及一段关于把想法做出来并保留成长过程的简洁辅助表达。

#### Scenario: 访客打开主页
- **WHEN** 访客打开 `/`
- **THEN** 访客可以识别网站属于谁，并理解它会呈现作品、实验和持续进步

### Requirement: 主页遵循已确认的内容优先级
主页 SHALL 按照以下顺序呈现入口：精选作品、当前探索、个人介绍、笔记和联系方式。

#### Scenario: 访客浏览主页区域
- **WHEN** 访客从上到下阅读主页
- **THEN** 各内容区域按照已确认的优先级顺序出现

### Requirement: 主页提供清晰的后续操作
主页 SHALL 提供带有明确描述的链接，指向公开档案区域和个人介绍。

#### Scenario: 访客选择探索区域
- **WHEN** 访客选择一个主页入口
- **THEN** 访客可以到达对应的公开路由，不会遇到缺失页面
```

## openspec/changes/portfolio-v2-mvp-foundation/specs/portfolio-content-model/spec.md

- Source: openspec/changes/portfolio-v2-mvp-foundation/specs/portfolio-content-model/spec.md
- Lines: 1-29
- SHA256: 4f09dd49f8d610a960332642f0738103ac7e81291794021430f92c8320b781fc

```md
## ADDED Requirements

### Requirement: 档案内容类型分别表示
网站 SHALL 将作品条目、探索条目和笔记条目表示为独立的结构化内容类型。

#### Scenario: 维护者添加档案内容
- **WHEN** 维护者撰写作品条目、探索条目或笔记条目
- **THEN** 条目存储在对应的内容类型中，并可以在相应的公开档案区域列出

### Requirement: 索引内容包含最小事实摘要
每个档案条目 SHALL 支持索引页所需的事实字段：标题、简洁摘要，以及相关日期或状态值。

#### Scenario: 档案页面列出已撰写条目
- **WHEN** 档案页面渲染一个已撰写条目
- **THEN** 页面呈现足够的事实摘要信息，使访客能够判断该条目是否与自己相关

### Requirement: 集中维护个人资料与联系信息
网站 SHALL 在一个中央个人资料数据源中维护个人介绍和联系方式。

#### Scenario: 维护者更新个人资料
- **WHEN** 维护者更新中央个人资料数据
- **THEN** 呈现相关个人资料或联系信息的公开页面使用更新后的值

### Requirement: 空档案保持诚实
档案区域在没有已撰写条目时 SHALL 显示简洁空状态，并且 SHALL NOT 将虚构作品或占位声明作为真实内容呈现。

#### Scenario: 档案没有已撰写条目
- **WHEN** 访客打开没有已撰写条目的档案区域
- **THEN** 页面呈现诚实空状态，而不是虚构的作品集内容
```

## openspec/changes/portfolio-v2-mvp-foundation/specs/public-site-structure/spec.md

- Source: openspec/changes/portfolio-v2-mvp-foundation/specs/public-site-structure/spec.md
- Lines: 1-29
- SHA256: 1031093cbcad062897726a1709ca11a232389067218201bf5ddd0eaf961f22da

```md
## ADDED Requirements

### Requirement: 公开档案路由可访问
网站 SHALL 为主页、作品、探索、笔记和关于区域提供公开路由。

#### Scenario: 访客打开公开档案路由
- **WHEN** 访客打开 `/`、`/work`、`/explorations`、`/notes` 或 `/about`
- **THEN** 网站返回所请求区域的页面

### Requirement: 共享导航提供主要路由入口
每个公开页面 SHALL 包含共享导航，并使用带有明确描述的链接指向主页、作品、探索、笔记和关于区域。

#### Scenario: 访客从内部页面导航
- **WHEN** 访客打开一个内部公开路由
- **THEN** 访客可以使用共享导航访问每个主要路由

### Requirement: 基础导航支持无障碍访问
共享导航 SHALL 使用语义化标记，支持键盘访问，并为交互链接提供清晰可见的焦点状态。

#### Scenario: 键盘用户遍历导航
- **WHEN** 访客在公开页面上使用键盘导航
- **THEN** 每个导航链接都可以获得焦点，并且焦点状态清晰可辨

### Requirement: 联系入口可用
网站 SHALL 提供清晰的联系入口，不要求使用专用联系服务。

#### Scenario: 访客希望联系 Amu
- **WHEN** 访客寻找联系 Amu 的方式
- **THEN** 访客可以从公开网站中找到标签明确的联系入口
```

