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

## Session Changelog — July 22–23, 2026

### 1. Self-host Google Fonts
- **Removed** all Google Fonts CDN `<link>` tags from `Base.astro` (preconnects + stylesheet)
- **Added** `@fontsource-variable/lora` and `@fontsource/space-mono` as npm dependencies
- Font imports: Lora as variable font, Space Mono at specific weights (400, 400italic, 700, 700italic)
- Updated `global.css`: `--font-heading` now uses `"Lora Variable", "Lora", serif`
- **Result**: Zero external font requests, no FOUT, no Google tracking

### 2. Cuelume — UI Sound Effects
- **Installed** `cuelume` (~2KB, zero deps, Web Audio API synthesized sounds)
- **Initialized** via `import { bind } from 'cuelume'; bind();` in `Base.astro` client script
- **Sound map after cleanup** (sounds only on same-page elements to avoid navigation cut-off):
  - `All` tag filter button: `data-cuelume-release="release"` (plays on pointerup)
  - Per-tag filter buttons: `data-cuelume-press="droplet"` (plays on pointerdown)
- Navigation sounds (bloom on nav, success on post links, droplet on tag links) **removed** — page navigation kills the AudioContext mid-sound

### 3. Animation & Nav Fixes (via review-animations skill)
- **Nav underline GPU fix**: Replaced `width: 0 → 100%` with `transform: scaleX(0 → 1)` + `transform-origin: left` in `.nav-link::after` — now GPU composited
- **Heading duration**: Reduced "Recent Writing" from 400ms to 300ms (under UI budget)
- **Hover gating**: Wrapped `.tag-btn:hover` and `.nav-link:hover::after` inside `@media (hover: hover) and (pointer: fine)` — no false hover motion on touch devices
- **Prose link easing**: Swapped built-in `ease-out` to project's custom `var(--ease-out)` in `PostLayout.astro`
- **Nav hover underline restored** (GPU-friendly transform, gated behind hover media query)
- **Hover color removed**: Nav links no longer change to brown (`hover:text-gradient-4` removed) — stay cream on hover
- **Active state removed**: Reverted active-page underline logic (was using `isCurrentPage()`), now simple hover-only underline
- **Cleaned up** `isCurrentPage()` function and `class:list` active logic from `Base.astro`

### 4. Typography Audit (via better-typography skill)
- **`font-synthesis: none`** on `body` — prevents browser-faked bold/italic (all variants are loaded)
- **Line-height**: body → `1.6`, headings → `1.15`, prose body → `1.6` (was 1.7)
- **`text-wrap: balance`** on all `h1, h2, h3` globally
- **`text-pretty`** on post descriptions (`index.astro`, `writing.astro`, `tags/[tag].astro`, `about.astro`)
- **`tabular-nums`** on tag counts (`tags/index.astro`)
- **Prose underline**: Added `text-underline-position: from-font`, `text-decoration-thickness: from-font`, `text-decoration-skip-ink: auto` on `.prose-custom a` (`PostLayout.astro`)
- **Tracking**: Added `letter-spacing: -0.025em` (tracking-tight) to all `h1`–`h6` globally — follows Principle 8 (large headings benefit from slight negative tracking)

### 5. Spacing & Layout
- **Increased top padding**: All listing/detail pages (writing.astro, about.astro, tags/index.astro, tags/[tag].astro, PostLayout.astro) changed from `pt-20 md:py-16` → `pt-36 md:py-28` — giving ~5.5rem visible gap above headings on mobile (nav is ~3.5rem)
- **Sticky footer**: Added flexbox sticky footer to `global.css` — `body { display: flex; flex-direction: column; min-height: 100vh; }` and `main { flex: 1; }` — footer stays at bottom on short pages
