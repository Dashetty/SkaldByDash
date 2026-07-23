# Cuelume: Keep Sounds Only on Non-Navigating Elements

**Status:** `ready-for-agent`

---

## Problem Statement

Cuelume's synthesized UI sounds play on `pointerdown`, but when clicking `<a>` tags that navigate to a new page (nav links, writing post links, tag badge links, tag cloud links), the browser unloads the page and destroys the shared `AudioContext` before the sound finishes playing. The sound cuts off mid-play.

Tag filter buttons (`<button>` elements on the homepage) work correctly because they stay on the same page — the sound completes naturally.

The fix for navigation sounds would require a custom delay script that intercepts clicks, prevents default navigation, lets the sound play, then navigates. This adds complexity and a small delay to every navigation click.

**Decision:** Instead of adding complexity to fix sounds on navigation elements, **only use sounds on elements that don't cause page navigation.** This means keeping sounds only on the tag filter buttons on the homepage, and removing sounds from all `<a>` tags that navigate.

## Solution

Remove `data-cuelume-press` from all navigation elements. Keep `data-cuelume-press="droplet"` only on the tag filter `<button>` elements on the homepage.

## User Stories

1. As a site visitor, I want to hear a droplet sound when clicking tag filter buttons to filter posts, so I get satisfying feedback for same-page interactions.
2. As a site visitor, I don't want sounds to cut off mid-play when navigating between pages, because that feels broken.
3. As a developer, I want zero complexity — no custom delay scripts, no view transitions, no audio persistence hacks.

## Implementation Decisions

### Elements that KEEP sounds (no navigation — same-page interaction)
| File | Element | Sound | Reason |
|------|---------|-------|--------|
| `src/pages/index.astro` | Tag filter "All" button | `droplet` | Stays on page, filters posts via JS |
| `src/pages/index.astro` | Per-tag filter buttons | `droplet` | Stays on page, filters posts via JS |

### Elements that LOSE sounds (navigation — page unloads, sound cuts off)
| File | Element | Sound (removed) |
|------|---------|-----------------|
| `src/layouts/Base.astro` | Nav link: Home | `bloom` |
| `src/layouts/Base.astro` | Nav link: Writing | `bloom` |
| `src/layouts/Base.astro` | Nav link: About | `bloom` |
| `src/pages/index.astro` | Post card link → article | `success` |
| `src/pages/writing.astro` | Post card link → article | `success` |
| `src/pages/tags/[tag].astro` | Post card link → article | `success` |
| `src/pages/tags/index.astro` | Tag cloud link → tag page | `droplet` |
| `src/layouts/PostLayout.astro` | Tag badge link → tag page | `droplet` |

### Total changes
- **6 files** modified: remove `data-cuelume-press="..."` attribute from navigation elements
- **0 dependencies** added or removed
- **0 new code** — purely deleting attributes

### What stays the same
- `bind()` call in Base.astro stays — it's needed for the tag filter buttons
- cuelume package stays installed
- `import { bind } from 'cuelume'` stays

## Testing Decisions

### How to verify
1. **Build** — `npm run build` succeeds with no errors
2. **Click tag filter buttons on homepage** — droplet sound plays fully (no cut-off)
3. **Click nav links, post links, tag links** — no sound plays (silent navigation, no broken cut-off audio)

### Edge cases
- Tag filter buttons use `pointerdown` via cuelume's `bind()` — same as before, works fine
- cuelume's `bind()` is idempotent — safe to call even if only a few elements use `data-cuelume-*` attributes

## Out of Scope

- **Navigation sounds** — Not implementing any form of delayed navigation or audio persistence. If navigation sounds are wanted in the future, they'd need a proper solution (service worker audio, top-level frame, or View Transitions + transition:persist).
- **Hover sounds** — Not adding `data-cuelume-hover` anywhere.
- **New sounds** — Not adding sounds to any new elements. This is purely a removal/consolidation.

## Further Notes

- cuelume's `bind()` uses event delegation on `document`. It's efficient even when only a few elements have `data-cuelume-*` attributes — the `closest()` call just returns `null` for non-matching clicks, which is a fast no-op.
- The total lines changed: **~8 deletions** across 6 files. This is the simplest possible fix.
