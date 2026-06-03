---
change: portfolio-homepage-status-guidance
design-doc: docs/superpowers/specs/2026-06-03-portfolio-homepage-status-guidance-design.md
archived-with: 2026-06-03-portfolio-homepage-status-guidance
---

# Portfolio Homepage Status Guidance Plan

## Task 1: Add Homepage Status Content

Modify `src/pages/index.astro`:

- Add a `statusSteps` array with three honest current-stage messages.
- Render a status panel between the hero and section grid.

Verify with `npm run build`.

## Task 2: Add Minimal Status Panel Styles

Modify `src/layouts/BaseLayout.astro`:

- Add compact styles for `.status-panel` and its list.
- Keep card radius at 8px and avoid new decorative visual systems.

Verify with `npm run build` and browser check of `/`.

## Task 3: Complete Checklist

Update `openspec/changes/portfolio-homepage-status-guidance/tasks.md` as each task completes.

Final verification:

- `npm run build`
- `npx openspec validate portfolio-homepage-status-guidance`
