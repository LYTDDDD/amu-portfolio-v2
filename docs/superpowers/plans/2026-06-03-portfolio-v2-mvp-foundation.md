---
change: portfolio-v2-mvp-foundation
design-doc: docs/superpowers/specs/2026-06-03-portfolio-v2-mvp-foundation-design.md
base-ref: d5405a5a5afa2f940e00dba9f145c21f215a7a18
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---

# Portfolio V2 MVP Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 建立 Amu 个人创作档案的第一版静态内容与路由基础。

**Architecture:** 使用 Astro 静态站点、三个内容集合和一个独立个人资料模块。共享布局负责语义结构、导航、主要内容地标和联系状态；公开页面只渲染中文单语内容与诚实空状态。

**Tech Stack:** Astro 6.4.2, TypeScript, Astro Content Collections, CSS in Astro components.

archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---

## 文件结构

- Modify: `.gitignore`，忽略视觉辅助生成的 `.superpowers/` 临时目录。
- Create: `src/content.config.ts`，定义 `work`、`explorations`、`notes` 内容集合 schema。
- Create: `src/content/work/.gitkeep`、`src/content/explorations/.gitkeep`、`src/content/notes/.gitkeep`，保留空集合目录。
- Create: `src/data/profile.ts`，集中维护个人资料、核心表达和联系状态。
- Create: `src/components/SiteNav.astro`，共享主导航。
- Create: `src/components/EmptyState.astro`，诚实空状态组件。
- Create: `src/components/ArchiveList.astro`，档案索引列表组件。
- Create: `src/layouts/BaseLayout.astro`，共享 HTML 文档、导航和基础样式。
- Modify: `src/pages/index.astro`，替换 Astro 默认首页。
- Create: `src/pages/work.astro`，作品索引页。
- Create: `src/pages/explorations.astro`，探索索引页。
- Create: `src/pages/notes.astro`，笔记索引页。
- Create: `src/pages/about.astro`，关于页。
- Modify: `openspec/changes/portfolio-v2-mvp-foundation/tasks.md`，每完成一个实现任务后勾选对应任务。

## Task 1: 工具卫生与内容基础

**Files:**
- Modify: `.gitignore`
- Create: `src/content.config.ts`
- Create: `src/content/work/.gitkeep`
- Create: `src/content/explorations/.gitkeep`
- Create: `src/content/notes/.gitkeep`
- Create: `src/data/profile.ts`
- Modify: `openspec/changes/portfolio-v2-mvp-foundation/tasks.md`

- [ ] **Step 1: 将视觉辅助临时目录加入忽略规则**

在 `.gitignore` 中加入：

```gitignore
.superpowers/
```

- [ ] **Step 2: 创建内容集合 schema**

创建 `src/content.config.ts`：

```ts
import { defineCollection, z } from "astro:content";

const work = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.date(),
  }),
});

const explorations = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.string(),
  }),
});

const notes = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.date(),
  }),
});

export const collections = { work, explorations, notes };
```

- [ ] **Step 3: 创建空集合目录保留文件**

创建以下空文件：

```text
src/content/work/.gitkeep
src/content/explorations/.gitkeep
src/content/notes/.gitkeep
```

- [ ] **Step 4: 创建个人资料数据源**

创建 `src/data/profile.ts`：

```ts
export const profile = {
  name: "Amu",
  identity: "持续把想法做出来的创造者",
  tagline: "把想法做出来，也把成长留下来。",
  supporting:
    "我用设计、代码与 AI 持续实现自己的想法，记录实验、作品和每一次进步。",
  intro:
    "这里会逐步整理我的作品、探索和笔记。第一版先建立清晰可靠的个人创作档案基础。",
  contactStatus: "联系方式准备中",
} as const;
```

- [ ] **Step 5: 执行构建验证**

Run: `npm run build`

Expected: 构建通过，未出现内容集合或 TypeScript 导入错误。

- [ ] **Step 6: 勾选 OpenSpec 任务**

在 `openspec/changes/portfolio-v2-mvp-foundation/tasks.md` 勾选：

- `1.1`
- `1.2`
- `1.3`

- [ ] **Step 7: Commit**

```bash
git add .gitignore src/content.config.ts src/content src/data/profile.ts openspec/changes/portfolio-v2-mvp-foundation/tasks.md
git commit -m "feat: add portfolio content foundation"
```

## Task 2: 共享布局与组件

**Files:**
- Create: `src/components/SiteNav.astro`
- Create: `src/components/EmptyState.astro`
- Create: `src/components/ArchiveList.astro`
- Create: `src/layouts/BaseLayout.astro`
- Modify: `openspec/changes/portfolio-v2-mvp-foundation/tasks.md`

- [ ] **Step 1: 创建共享导航**

创建 `src/components/SiteNav.astro`：

```astro
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---
const links = [
  { href: "/", label: "首页" },
  { href: "/work", label: "作品" },
  { href: "/explorations", label: "探索" },
  { href: "/notes", label: "笔记" },
  { href: "/about", label: "关于" },
];
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---

<nav class="site-nav" aria-label="主导航">
  <a class="brand" href="/">Amu</a>
  <div class="nav-links">
    {links.map((link) => <a href={link.href}>{link.label}</a>)}
  </div>
</nav>
```

- [ ] **Step 2: 创建空状态组件**

创建 `src/components/EmptyState.astro`：

```astro
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---
interface Props {
  title: string;
  message: string;
}

const { title, message } = Astro.props;
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---

<section class="empty-state" aria-label={title}>
  <h2>{title}</h2>
  <p>{message}</p>
</section>
```

- [ ] **Step 3: 创建档案列表组件**

创建 `src/components/ArchiveList.astro`：

```astro
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---
interface Entry {
  slug: string;
  data: {
    title: string;
    summary: string;
    date?: Date;
    status?: string;
  };
}

interface Props {
  entries: Entry[];
}

const { entries } = Astro.props;
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---

<ul class="archive-list">
  {
    entries.map((entry) => (
      <li>
        <article>
          <p class="eyebrow">
            {entry.data.status ?? entry.data.date?.toLocaleDateString("zh-CN")}
          </p>
          <h2>{entry.data.title}</h2>
          <p>{entry.data.summary}</p>
        </article>
      </li>
    ))
  }
</ul>
```

- [ ] **Step 4: 创建共享布局**

创建 `src/layouts/BaseLayout.astro`：

```astro
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---
import SiteNav from "../components/SiteNav.astro";
import { profile } from "../data/profile";

interface Props {
  title?: string;
  description?: string;
}

const {
  title = "Amu - 个人创作档案",
  description = profile.supporting,
} = Astro.props;

const pageTitle = title === "Amu - 个人创作档案" ? title : `${title} | Amu`;
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---

<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <meta name="description" content={description} />
    <meta name="generator" content={Astro.generator} />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" href="/favicon.ico" />
    <title>{pageTitle}</title>
  </head>
  <body>
    <a class="skip-link" href="#main-content">跳到主要内容</a>
    <SiteNav />
    <main id="main-content" class="site-main">
      <slot />
    </main>
    <footer class="site-footer" aria-label="联系信息">
      <p>{profile.contactStatus}</p>
    </footer>
  </body>
</html>

<style is:global>
  :root {
    color-scheme: light;
    --bg: #f7f3ec;
    --surface: #fffaf2;
    --text: #1d1b18;
    --muted: #665f55;
    --line: #ded4c4;
    --accent: #6f4e2f;
    --focus: #1d4ed8;
    font-family:
      Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
      sans-serif;
  }

  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    background: var(--bg);
    color: var(--text);
    line-height: 1.7;
  }

  a {
    color: inherit;
    text-underline-offset: 0.2em;
  }

  a:focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 4px;
  }

  .skip-link {
    left: 1rem;
    position: absolute;
    top: -4rem;
    z-index: 10;
  }

  .skip-link:focus {
    top: 1rem;
  }

  .site-nav,
  .site-main,
  .site-footer {
    margin: 0 auto;
    max-width: 960px;
    padding: 1.25rem;
  }

  .site-nav {
    align-items: center;
    display: flex;
    gap: 1rem;
    justify-content: space-between;
  }

  .brand {
    font-weight: 800;
    text-decoration: none;
  }

  .nav-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .nav-links a {
    color: var(--muted);
    text-decoration: none;
  }

  .nav-links a:hover {
    color: var(--text);
  }

  .site-main {
    padding-block: 2rem 4rem;
  }

  .hero,
  .page-heading,
  .section-card,
  .empty-state,
  .archive-list article {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 24px;
    padding: clamp(1.25rem, 4vw, 2rem);
  }

  .hero h1,
  .page-heading h1 {
    font-size: clamp(2rem, 8vw, 4.5rem);
    letter-spacing: -0.06em;
    line-height: 0.95;
    margin: 0 0 1rem;
  }

  .lead {
    color: var(--muted);
    font-size: clamp(1.05rem, 2vw, 1.25rem);
    max-width: 680px;
  }

  .section-grid {
    display: grid;
    gap: 1rem;
    margin-top: 1rem;
  }

  .section-card {
    display: grid;
    gap: 0.75rem;
  }

  .section-card h2,
  .empty-state h2,
  .archive-list h2 {
    margin: 0;
  }

  .section-card p,
  .empty-state p,
  .archive-list p {
    color: var(--muted);
    margin: 0;
  }

  .archive-list {
    display: grid;
    gap: 1rem;
    list-style: none;
    margin: 1rem 0 0;
    padding: 0;
  }

  .eyebrow {
    color: var(--accent);
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .site-footer {
    border-top: 1px solid var(--line);
    color: var(--muted);
  }

  @media (max-width: 640px) {
    .site-nav {
      align-items: flex-start;
      flex-direction: column;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
    }
  }
</style>
```

- [ ] **Step 5: 执行构建验证**

Run: `npm run build`

Expected: 构建通过，组件导入无错误。

- [ ] **Step 6: 勾选 OpenSpec 任务**

在 `tasks.md` 勾选：

- `2.1`
- `2.2`
- `2.3`

- [ ] **Step 7: Commit**

```bash
git add src/components src/layouts openspec/changes/portfolio-v2-mvp-foundation/tasks.md
git commit -m "feat: add shared portfolio layout"
```

## Task 3: 公开路由

**Files:**
- Modify: `src/pages/index.astro`
- Create: `src/pages/work.astro`
- Create: `src/pages/explorations.astro`
- Create: `src/pages/notes.astro`
- Create: `src/pages/about.astro`
- Modify: `openspec/changes/portfolio-v2-mvp-foundation/tasks.md`

- [ ] **Step 1: 替换默认首页**

将 `src/pages/index.astro` 替换为：

```astro
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---
import BaseLayout from "../layouts/BaseLayout.astro";
import { profile } from "../data/profile";

const sections = [
  {
    title: "精选作品",
    body: "作品内容正在整理中。第一版先建立清晰可靠的展示入口。",
    href: "/work",
    linkText: "前往作品页",
  },
  {
    title: "当前探索",
    body: "探索记录正在准备中，用来呈现想法从雏形到结果的过程。",
    href: "/explorations",
    linkText: "前往探索页",
  },
  {
    title: "个人介绍",
    body: profile.intro,
    href: "/about",
    linkText: "了解 Amu",
  },
  {
    title: "笔记",
    body: "笔记内容正在整理中，后续会记录设计、代码、AI 工作流与成长复盘。",
    href: "/notes",
    linkText: "前往笔记页",
  },
  {
    title: "联系方式",
    body: profile.contactStatus,
    href: "/about",
    linkText: "查看关于页",
  },
];
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---

<BaseLayout>
  <section class="hero" aria-labelledby="home-title">
    <p class="eyebrow">{profile.identity}</p>
    <h1 id="home-title">{profile.tagline}</h1>
    <p class="lead">{profile.supporting}</p>
  </section>

  <section class="section-grid" aria-label="主页内容入口">
    {
      sections.map((section) => (
        <article class="section-card">
          <h2>{section.title}</h2>
          <p>{section.body}</p>
          <a href={section.href}>{section.linkText}</a>
        </article>
      ))
    }
  </section>
</BaseLayout>
```

- [ ] **Step 2: 创建三个档案索引页**

创建 `src/pages/work.astro`：

```astro
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---
import { getCollection } from "astro:content";
import ArchiveList from "../components/ArchiveList.astro";
import EmptyState from "../components/EmptyState.astro";
import BaseLayout from "../layouts/BaseLayout.astro";

const entries = await getCollection("work");
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---

<BaseLayout title="作品" description="Amu 的精选作品索引。">
  <section class="page-heading">
    <h1>作品</h1>
    <p class="lead">这里会整理已经完成或值得展示的代表作品。</p>
  </section>

  {
    entries.length > 0 ? (
      <ArchiveList entries={entries} />
    ) : (
      <EmptyState title="作品正在整理中" message="第一版先建立作品入口，真实作品会在后续内容盘点后加入。" />
    )
  }
</BaseLayout>
```

创建 `src/pages/explorations.astro`：

```astro
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---
import { getCollection } from "astro:content";
import ArchiveList from "../components/ArchiveList.astro";
import EmptyState from "../components/EmptyState.astro";
import BaseLayout from "../layouts/BaseLayout.astro";

const entries = await getCollection("explorations");
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---

<BaseLayout title="探索" description="Amu 正在推进的想法与实验。">
  <section class="page-heading">
    <h1>探索</h1>
    <p class="lead">这里会记录正在形成中的想法、实验和阶段性进展。</p>
  </section>

  {
    entries.length > 0 ? (
      <ArchiveList entries={entries} />
    ) : (
      <EmptyState title="探索正在准备中" message="第一版先保留探索入口，后续会加入真实实验记录。" />
    )
  }
</BaseLayout>
```

创建 `src/pages/notes.astro`：

```astro
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---
import { getCollection } from "astro:content";
import ArchiveList from "../components/ArchiveList.astro";
import EmptyState from "../components/EmptyState.astro";
import BaseLayout from "../layouts/BaseLayout.astro";

const entries = await getCollection("notes");
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---

<BaseLayout title="笔记" description="Amu 关于设计、代码、AI 与成长的笔记。">
  <section class="page-heading">
    <h1>笔记</h1>
    <p class="lead">这里会沉淀设计、代码、AI 工作流与项目复盘。</p>
  </section>

  {
    entries.length > 0 ? (
      <ArchiveList entries={entries} />
    ) : (
      <EmptyState title="笔记正在整理中" message="第一版先保留笔记入口，后续会加入真实记录。" />
    )
  }
</BaseLayout>
```

- [ ] **Step 3: 创建关于页**

创建 `src/pages/about.astro`：

```astro
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---
import BaseLayout from "../layouts/BaseLayout.astro";
import { profile } from "../data/profile";
archived-with: 2026-06-03-portfolio-v2-mvp-foundation
---

<BaseLayout title="关于" description="关于 Amu 的个人介绍。">
  <section class="page-heading">
    <p class="eyebrow">{profile.identity}</p>
    <h1>{profile.name}</h1>
    <p class="lead">{profile.supporting}</p>
  </section>

  <section class="section-card" aria-labelledby="about-intro">
    <h2 id="about-intro">关于我</h2>
    <p>{profile.intro}</p>
  </section>

  <section class="section-card" aria-labelledby="about-contact">
    <h2 id="about-contact">联系</h2>
    <p>{profile.contactStatus}</p>
  </section>
</BaseLayout>
```

- [ ] **Step 4: 执行构建验证**

Run: `npm run build`

Expected: 构建通过，并生成 `/`、`/work/`、`/explorations/`、`/notes/`、`/about/`。

- [ ] **Step 5: 勾选 OpenSpec 任务**

在 `tasks.md` 勾选：

- `3.1`
- `3.2`
- `3.3`
- `3.4`

- [ ] **Step 6: Commit**

```bash
git add src/pages openspec/changes/portfolio-v2-mvp-foundation/tasks.md
git commit -m "feat: add public portfolio routes"
```

## Task 4: 验证与收尾

**Files:**
- Modify: `openspec/changes/portfolio-v2-mvp-foundation/tasks.md`

- [ ] **Step 1: 执行生产构建**

Run: `npm run build`

Expected: Astro build exits with code 0.

- [ ] **Step 2: 本地浏览器检查**

启动开发服务器：

```bash
npm run dev -- --host 127.0.0.1 --port 3048
```

检查：

- `http://127.0.0.1:3048/`
- `http://127.0.0.1:3048/work`
- `http://127.0.0.1:3048/explorations`
- `http://127.0.0.1:3048/notes`
- `http://127.0.0.1:3048/about`

- [ ] **Step 3: 无障碍基础检查**

用键盘 Tab 遍历共享导航。Expected:

- 每个导航链接可以获得焦点。
- 焦点状态清晰可见。
- 页面有主内容地标。
- 空状态文案真实，不出现虚构作品或虚构联系方式。

- [ ] **Step 4: 遗留资源检查**

Run:

```bash
rg -n "scrapbook|collage|polaroid|sticker|task-note|reference-style|public/pic|myindex" src public
```

Expected: 无旧项目样式、装饰资源或旧路径引用。

- [ ] **Step 5: 勾选 OpenSpec 验证任务**

在 `tasks.md` 勾选：

- `4.1`
- `4.2`
- `4.3`
- `4.4`

- [ ] **Step 6: Commit**

```bash
git add openspec/changes/portfolio-v2-mvp-foundation/tasks.md
git commit -m "chore: verify portfolio foundation"
```

## 自检

- `homepage-orientation` 覆盖于 Task 3 首页结构与 Task 4 路由检查。
- `public-site-structure` 覆盖于 Task 2 共享导航、Task 3 五个路由和 Task 4 键盘检查。
- `portfolio-content-model` 覆盖于 Task 1 内容集合与个人资料模块。
- 本计划不包含详情页、CMS、搜索、筛选、分析服务、旧项目迁移或最终视觉系统。
