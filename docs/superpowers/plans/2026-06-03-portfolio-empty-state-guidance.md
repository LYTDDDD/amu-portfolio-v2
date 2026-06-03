---
change: portfolio-empty-state-guidance
design-doc: docs/superpowers/specs/2026-06-03-portfolio-empty-state-guidance-design.md
archived-with: 2026-06-03-portfolio-empty-state-guidance
---

# Portfolio Empty State Guidance Plan

## Task 1: Extend EmptyState

Modify `src/components/EmptyState.astro`:

- Add optional `items?: string[]` prop.
- Render a short unordered list only when `items` is present and non-empty.
- Keep existing title/message behavior unchanged.

Verify with `npm run build`.

## Task 2: Add Page-Specific Guidance

Modify:

- `src/pages/work.astro`
- `src/pages/explorations.astro`
- `src/pages/notes.astro`

For each empty state, pass 3 concise guidance items that explain what is being prepared without inventing real content.

Verify with `npm run build` and browser route checks.

## Task 3: Complete OpenSpec Checklist

Update `openspec/changes/portfolio-empty-state-guidance/tasks.md` as tasks complete.

Final verification:

- `npm run build`
- `npx openspec validate portfolio-empty-state-guidance`
