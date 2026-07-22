Status: ready-for-agent

# Web Interface Guidelines Fixes

## Problem Statement

A Web Interface Guidelines review uncovered 12+ issues across the blog: interactive elements have no visible focus indicator (keyboard navigation broken), dark theme metadata is missing (scrollbars/inputs render in light mode on a dark site), touch interactions lack `touch-action: manipulation` (300ms tap delay on mobile), the Tag filter state isn't reflected in the URL (lost on refresh), headings don't use `text-wrap: balance` (widows/orphans in long titles), the post list has no `aria-live` region for screen reader announcements, a stale layout file (`Layout.astro`) still ships with a wrong title, and the `PostLayout` uses a stale collection type (`'blog'` instead of `'writing'`).

## Solution

Fix every finding from the review. Each fix is self-contained, narrow in scope, and independently testable.

## User Stories

1. As a keyboard-only user, I want visible focus rings on all interactive elements so I can navigate the site without a mouse
2. As a screen reader user, I want a skip-to-content link so I can bypass the fixed nav and jump directly to the main content
3. As a screen reader user, I want the Tag filter to announce filtered results via `aria-live` so I know which Writing items are shown
4. As a dark-theme user, I want the browser to render dark scrollbars, inputs, and address bar by declaring `color-scheme: dark`
5. As a mobile user, I want navigation Links and Tag filter Buttons to respond immediately without a 300ms double-tap delay
6. As a reader, I want long headings to wrap without a single word stranded on its own line (widow)
7. As a reader on a tag page, I want tag count numbers to stay visually stable as the count changes
8. As a developer, I want the `PostLayout` to type-check against the correct Writing collection instead of the old `blog` name
9. As a developer, I want stale/unused files cleaned up so they don't cause confusion

## Implementation Decisions

### Focus ring

- Add a `focus-visible` utility to `global.css` using `--color-gradient-1` (gold) as the ring color:
  ```
  @utility focus-ring {
    &:focus-visible {
      outline: 2px solid var(--color-gradient-1);
      outline-offset: 2px;
    }
  }
  ```
- Apply `focus-ring` to all `<a>` nav Links, Tag filter `<button>`s, and any other interactive element (tag links in Writing list, post tag pills on post pages)
- No `outline: none` or `outline: 0` anywhere — always paired with replacement

### Skip-to-content

- Add a skip link as the first child of `<body>` in `Base.astro`:
  ```
  <a href="#main-content" class="skip-link">Skip to content</a>
  ```
- Style `.skip-link` as visually hidden until focused (screen-position off-screen or tiny, then reveal on `:focus`/`:focus-visible`)
- Add `id="main-content"` to the `<main>` element in `Base.astro`

### aria-live on Tag filter

- Add `aria-live="polite"` and `aria-atomic="true"` to the post list container (`#post-list`) in `index.astro`
- Screen readers will announce "N items shown" when the filter changes

### color-scheme and theme-color

- Add `<meta name="color-scheme" content="dark">` to `<head>` in `Base.astro`
- Add `<meta name="theme-color" content="...">` to `<head>` in `Base.astro` using the `--color-gradient-7` value (oklch(0.248 0.033 77))

### touch-action

- Add `touch-action: manipulation` to all interactive elements — nav `<a>` Links, `<button>` elements, tag Links

### Text-wrap on headings

- Add `text-wrap: balance` to all `<h1>` headings across every page (Home Hero, About, Writing list, Tag index, Tag filtered page, Post page)

### Tabular numbers on counts

- Add `font-variant-numeric: tabular-nums` to the tag count span on the Tag index page (`tags/index.astro`)

### URL state for Tag filter

- On filter click, push a `?tag=` query param via `history.replaceState` (not `pushState` — no back-button entry)
- On page load, read `?tag=` from URL and apply the filter automatically
- If no URL param, default to "All"
- Keep client-side filtering; no server-side routing change

### Stale Layout file

- Remove `src/layouts/Layout.astro` — it has a wrong title ("Astro Basics"), no global.css import, no nav, and duplicates what `Base.astro` provides. Verify no page imports it before removing.

### Collection type fix

- Already corrected: `PostLayout.astro` now uses `CollectionEntry<'writing'>` instead of the stale `'blog'`

## Testing Decisions

- **Seam**: Astro build (`astro build` catches TypeScript errors and missing imports). This is the highest existing seam — no test runner is set up.
- **What makes a good test**: Type checking passes (no `CollectionEntry` mismatches, no missing imports). Visual verification of focus rings (tab through every page), skip link visibility on first Tab press, `aria-live` announcement via browser devtools/a11y tree.
- **Modules tested**: All pages import `Base.astro` which carries the new `<head>` metadata and skip link — the build verifies this.
- **Prior art**: No existing tests. This spec does not propose adding a test framework; manual verification + build pass is sufficient for these fixes.

## Out of Scope

- Adding a full test framework (Playwright, Vitest)
- Refactoring the Tag filter to use server-side routing instead of client-side filtering
- Redesigning the Hero or Shader
- Adding new pages or content
- Dark mode toggle between light/dark (the site is dark-only)
- i18n or multi-language support

## Further Notes

- The `offsetHeight` reflow in the Tag filter script (`index.astro:133`) is a standard WAAPI reflow force. It is acknowledged but not fixed here — removing it would break the entrance animation on filtered-in items. If a future work item adds a test framework, this should be revisited.
- The `Layout.astro` removal should be confirmed with a search before deletion: `grep -r "from.*Layout\.astro" --include="*.astro" --include="*.md"` (excluding the `Base.astro` and `PostLayout.astro` lines that use the correct layout).
