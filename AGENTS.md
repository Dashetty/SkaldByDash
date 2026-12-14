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

## Session Changelog

### July 22–23, 2026 — Initial Setup & Typography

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

### 6. Hero Copy Refresh (July 23)
- Replaced generic "distributed systems, Rust" hero copy with personal content (dictionary definition, author intro)
- About page body text bumped from 14px to 16px
- Added `will-change: opacity` to shader to prevent first-frame stutter

### July 26, 2026 — Hero Design, Easing Audit, & Codebase Cleanup

### 7. Hero Design Overhaul
- **Welcome line split**: "Welcome," now its own line at `text-xl`; "I am Hardeep Dilip Shetty — aka Dash." on the line below at `text-lg` with name in Lora (font-heading)
- **Optical weight matching**: Name weight fine-tuned from 600 → 550 → 500 to optically match the larger title weight
- **Final simplification**: Removed Welcome, name, and description lines entirely. Hero is now 2 lines: title + definition. The definition's `mb-8` → `mb-16` for generous breathing room before Recent Writing.
- Bio content lives exclusively on the About page.

### 8. Easing Audit (via review-animations skill)
- **Restored `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`** — the strong custom deceleration curve for all entrance animations (was replaced with standard `ease-out` keyword, now reverted)
- **Added `--ease-ui: cubic-bezier(.4, 0, .2, 1)`** — dedicated curve for UI interaction transitions (fast start, soft landing)
- **All entrance animations** (shader, hero, h2, posts) now use `var(--ease-out)` custom curve instead of standard `ease-out`
- **WAAPI animateIn** now uses custom curve string for consistency
- **Tag button press**: 200ms → 120ms (within 100-160ms button press budget)
- **All UI moves** (nav underline, tag hover, prose link color) use `var(--ease-ui)`

### 9. Landing Page Nav Underline Removed
- Golden hover underline on nav links hidden on the home page (invisible against Paper Warp shader gold tones)
- Added `isHome` prop to `Base.astro`; `.home-page .nav-link::after { display: none; }`
- Underline still works on Writing and About pages (solid dark background)

### 10. Codebase Audit Fixes
- **PostLayout h1**: Added `md:text-4xl` for responsive consistency with listing pages
- **Font weight**: Changed inline `style="font-weight: 550"` to Tailwind's `font-[550]` for consistency
- **Tag button hit area**: `py-1` → `py-2` for larger touch targets (~22px → ~30px)
- **Skip link**: Added skip-to-content accessibility link to `Base.astro`

### 11. Nav Hover Press Feedback
- Nav links now have `hover:scale-[0.96]` + `hover:brightness-125` — a tactile compression + subtle glow on hover
- Both animate via Tailwind's `transition` utility (covers transform, filter, color)
- Works alongside the existing golden underline slide-in

### July 27, 2026 — Back Link, Better UI Polish, Post Navigation & Content

### 12. Back to Writing Link (Post Pages)
- Added `← Back to Writing` link above the `<h1>` in `PostLayout.astro` — static link to `/writing`
- Uses inline SVG arrow (proper left arrow with crossbar, not chevron), `text-sm`, `text-gradient-5`, `hover:text-gradient-1`, `active:scale-[0.96]`, `inline-flex items-center gap-2`
- Same pattern added to `tags/[tag].astro` for tag-filtered listings
- `inline-flex items-center` ensures perfect vertical centering of SVG arrow and text

### 13. Tag Page Back Link
- Added identical `← Back to Writing` link to `tags/[tag].astro` above the tag `<h1>`
- Consistent pattern — same SVG, same classes, same behavior

### 14. Code Block Scrollbar Improvements
- Added `-webkit-overflow-scrolling: touch` for iOS momentum scrolling on `<pre>` blocks
- Added `white-space: pre` to explicitly prevent code wrapping
- Custom WebKit scrollbar styles: 8px height, transparent track, semi-transparent thumb with hover state
- Firefox scrollbar via `scrollbar-color` (matching thumb color)

### 15. Color Scheme & Dark Mode
- Added `style="color-scheme: dark"` to `<html>` in `Base.astro` — fixes native scrollbar and input colors for dark theme (per Vercel web-interface-guidelines)

### 16. RSS Feed Link
- Added RSS icon SVG and "RSS" text link to footer in `Base.astro`, linking to `/rss.xml`
- `aria-label="Subscribe via RSS"` for accessibility, `aria-hidden="true"` on decorative icon

### 17. Post Content Width
- Changed `max-w-2xl` → `max-w-3xl` on article container in `PostLayout.astro` — gives ~100px more breathing room for code blocks and text on desktop

### 18. Read Time Display
- Computed from `post.body` in `[...slug].astro`: strips MDX imports/exports, counts words at 200 wpm, passes as `readTime` prop
- Displayed as `{n} min read` in post header metadata between date and tags

### 19. Previous / Next Post Navigation
- Added prev/next post navigation below article content in `PostLayout.astro`
- `[...slug].astro` sorts all posts by date, finds current index, passes adjacent posts as `prevPost`/`nextPost` props
- Responsive 2-column grid on desktop (`sm:grid-cols-2`), single column on mobile
- Shows "← Newer" / "Older →" arrows with post titles in heading font
- Only renders when there's at least one adjacent post

### July 28, 2026 — Toolchain, SEO & Content Pipeline

### 20. Package Manager Migrated to pnpm
- Repo had both `package-lock.json` (npm) and `pnpm-lock.yaml`; the trees disagreed, so `react/jsx-dev-runtime` failed to resolve and the dev server died with a misleading `module is not defined`
- `react` / `react-dom` were only *optional peers* of `@astrojs/react` — npm auto-installs those, pnpm does not. Now explicit dependencies
- Removed `package-lock.json`; committed `pnpm-lock.yaml` + `pnpm-workspace.yaml`; `packageManager` pinned in `package.json`

### 21. Type-Check Gate + CI
- Added `@astrojs/check` and `typescript@^6` (7 is unsupported by Volar) with a `pnpm check` script
- `.github/workflows/ci.yml` runs `check` + `build` on push to `main` and on PRs
- Fixed the 7 pre-existing type errors it surfaced (implicit `any` in the tag-filter script, possibly-null `e.target`, possible-undefined `post.body`)

### 22. Domain & URL Handling
- `site` in `astro.config.mjs` now reads `SITE_URL`, falling back to `https://skalddash.dev` with a build warning. See `.env.example`
- `robots.txt` became a generated endpoint (`src/pages/robots.txt.ts`) so its sitemap URL always matches `site`
- Verified canonical, `og:image`, sitemap, RSS and robots all follow `SITE_URL`

### 23. Shareability
- `Base.astro` gained canonical, `og:*`, `twitter:*`, author, theme-color, and RSS autodiscovery; `description` now has a real default instead of rendering empty
- New props: `image`, `ogType`, `publishedTime`, `updatedTime`
- `public/og-default.jpg` (1200x630) so link previews aren't blank
- 404 page; PWA manifest icon paths fixed (they 404'd) and recoloured to the dark palette
- Inner pages get an opaque header bar — the fixed nav was transparent, so body text scrolled under the nav links

### 24. Content Pipeline Consolidation
- `src/lib/posts.ts` is now the single source of truth for sorting, tags, dates, read time, drafts
- **Dates render in UTC.** `pubDate` coerces to UTC midnight, so builds west of UTC displayed the previous day
- **Tag slugs.** Tags are keyed by slug, so `"Distributed Systems"` no longer needs a space in the URL
- **Drafts.** `draft: true` is visible in `dev` and excluded from production builds, RSS, tags and prev/next
- RSS was emitting items in file order, not newest first; read time now ignores fenced code blocks
- Internal links use trailing slashes to match canonical URLs and the sitemap

### 25. Positioning & Copy
- Site repositioned from "distributed systems + Rust" to learning in public: broader About page, new `DEFAULT_DESCRIPTION`, RSS description, home `<title>`
- `hello-world.md` and `why-rust-distributed-systems.mdx` rewritten. Removed a fabricated Rust Book quote and corrected the project list (Redpanda is C++, not Rust)
- Fonts unchanged: Lora (headings) + Space Mono (body), both self-hosted via `@fontsource`

### July 28, 2026 — Social Cards, Structured Data, Share Kit

### 26. Build-Time OG Cards
- `src/pages/og/[...slug].png.ts` renders a 1200×630 PNG per published post via satori + `@resvg/resvg-js`, both devDependencies
- Fonts read straight out of `@fontsource` with `createRequire().resolve()`, no network at build time. Uses `.woff` because satori cannot parse `.woff2` — hence `@fontsource/lora` (static 600) as a devDependency next to the variable package the site renders with
- `satori` sizes content-box by default: without `boxSizing: 'border-box'` the padding pushes the footer off the canvas. Found by inspecting pixels, not by eye
- Tags are uppercased in JS rather than with `text-transform`, which satori does not guarantee
- Drafts never get a card: the route builds from `getPosts()`

### 27. Palette Shared With Image Rendering
- `src/lib/theme.ts` converts the CSS OKLCH tokens to hex for satori/resvg. Single source, no retyped hex values
- Contrast on the card: title 11.2:1, brand 7.3:1, tags 6.1:1, metadata 5.0:1 against gradient-7

### 28. Structured Metadata
- Post pages set `og:image`/`twitter:image` to their generated card, `og:type=article`, `article:published_time`, `article:modified_time` (when `updatedDate` exists) and one `article:tag` per tag
- `src/lib/seo.ts` owns canonical paths, card paths, and the `BlogPosting` JSON-LD; `<` is escaped so a title containing `</script>` cannot break the page
- JSON-LD renders in `<head>` via a `jsonLd` prop on `Base.astro`, `is:inline` so it is never touched by the bundler
- Non-post pages keep `og-default.jpg`

### 29. Recruiter Author Bar
- Sits under every post, above prev/next: name, one-line bio, GitHub / Resume / Email
- All links and the bio come from `src/lib/site.ts` and nowhere else

### 30. Dev-Only LinkedIn Share Kit
- `/share` shows each post's card with a download button, a link-free post draft, and a first-comment URL carrying `?utm_source=linkedin&utm_medium=social`
- Implemented as `src/pages/share/[...path].astro` returning no `getStaticPaths` outside dev. A page that *renders* a 404 still lands in `dist/` and a static host serves every emitted file with a 200, so rendering a 404 is not the same as excluding it
- `Base.astro` gained a `noindex` prop for it
