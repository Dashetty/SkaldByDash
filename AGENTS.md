## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Agent skills

### Issue tracker

Work is tracked as local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five canonical roles use default label strings. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout — `CONTEXT.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Session Changelog — July 22, 2026

All changes below are uncommitted in the working tree (106 insertions, 21 deletions across 10 files).

### 1. Self-host Google Fonts
- **Removed** all Google Fonts CDN `<link>` tags from `Base.astro` (preconnects + stylesheet)
- **Added** `@fontsource-variable/lora` and `@fontsource/space-mono` as npm dependencies
- Font imports: Lora as variable font, Space Mono at specific weights (400, 400italic, 700, 700italic)
- Updated `global.css`: `--font-heading` now uses `"Lora Variable", "Lora", serif`
- **Result**: Zero external font requests, no FOUT, no Google tracking

### 2. Cuelume — UI Sound Effects
- **Installed** `cuelume` (~2KB, zero deps, Web Audio API synthesized sounds)
- **Initialized** via `import { bind } from 'cuelume'; bind();` in `Base.astro` client script
- **Sound map**:
  - `data-cuelume-press="bloom"` on nav links (Home, Writing, About) — `Base.astro`
  - `data-cuelume-press="success"` on writing post links — `index.astro`, `writing.astro`, `tags/[tag].astro`
  - `data-cuelume-press="droplet"` on clickable tag elements — `index.astro` (filter buttons), `tags/index.astro` (tag cloud), `PostLayout.astro` (tag badges)

### 3. Animation Fixes (via review-animations skill)
- **Nav underline GPU fix**: Replaced `width: 0 → 100%` with `transform: scaleX(0 → 1)` + `transform-origin: left` in `.nav-link::after` — now GPU composited
- **Heading duration**: Reduced "Recent Writing" from 400ms to 300ms (under UI budget)
- **Hover gating**: Wrapped `.tag-btn:hover` and `.nav-link:hover::after` inside `@media (hover: hover) and (pointer: fine)` — no false hover motion on touch devices
- **Prose link easing**: Swapped built-in `ease-out` to project's custom `var(--ease-out)` in `PostLayout.astro`

### 4. Typography Audit (via better-typography skill)
- **`font-synthesis: none`** on `body` — prevents browser-faked bold/italic (all variants are loaded)
- **Line-height**: body → `1.6`, headings → `1.15`, prose body → `1.6` (was 1.7)
- **`text-wrap: balance`** on all `h1, h2, h3` globally
- **`text-pretty`** on post descriptions (`index.astro`, `writing.astro`, `tags/[tag].astro`, `about.astro`)
- **`tabular-nums`** on tag counts (`tags/index.astro`)
- **Prose underline**: Added `text-underline-position: from-font`, `text-decoration-thickness: from-font`, `text-decoration-skip-ink: auto` on `.prose-custom a` (`PostLayout.astro`)
