# Hero Redesign: Bold/Graphic Layout

**Status:** `ready-for-agent`

---

## Problem Statement

The hero section on the homepage uses generic technical blog copy and a flat single-column centered layout. The text does not reflect the author's actual content (system design, Python, AI) or personal identity. The layout lacks visual hierarchy and does not create the "curious engineer" atmosphere the brand aims for.

## Solution

Replace the hero text and layout with a bold, editorial/magazine-inspired design. The blog name becomes a massive centered masthead with a gold accent bar beneath it. A dictionary-style pronunciation line sits below the bar, followed by a decorative diamond pivot that transitions the reader from the centered "title card" to flush-left narrative text. This creates a beholding → reading motion that mirrors the Skald tradition of drawing listeners in before telling the story.

## Text Content (exact)

```
SkaldByDash

/skôld/ — n. A Viking poet who chronicled events in verse.

Welcome, I am Hardeep Dilip Shetty — aka Dash.

This space is for the stuff I figured out and wanted to share:
system design, Python, AI, and everything else a curious engineer runs into.
```

## User Stories

1. As a site visitor, I want the blog name to be the first thing I see — large and commanding — so that the brand identity is immediately established.
2. As a site visitor, I want a clear visual signal (accent bar) that separates the masthead from the supporting content, so that I intuitively understand the hierarchy.
3. As a site visitor, I want to see a dictionary-style pronunciation of "Skald," so that I learn what the name means and how to say it.
4. As a site visitor, I want to see who the author is in a personal, warm tone, so that I feel a human connection.
5. As a site visitor, I want to quickly understand what the blog covers, so that I know whether it is relevant to me.
6. As a site visitor, I want the hero content to be readable on both mobile and desktop, without text overlapping the shader background.
7. As a site visitor, I want a visual transition (the diamond) that signals a shift from "title card" to "narrative," guiding my eye naturally downward.
8. As a site visitor using prefers-reduced-motion, I want the hero to remain usable without animation.
9. As a developer, I want the hero layout to use additive CSS on top of a clean base, so that mobile and desktop share most of the markup.

## Implementation Decisions

### Color context: Shader brightness
The Paper Warp shader uses five colors, all with L > 0.8 (`oklch(0.816..0.923 ...)`), making the animated background extremely bright. The gradient overlay (`from-transparent via-gradient-7/30 to-gradient-7`) provides dark backing that increases toward the bottom of the hero. At the very top (title position), the overlay is nearly transparent, so the shader shines at L≈0.85 — almost identical to cream text at L=0.88.

### Layout flow (desktop)
1. **SkaldByDash** — centered, 5.5rem (88px), Lora bold 700, tracking-tight, leading-[1.0], cream (`text-gradient-8`), with `text-shadow: 0 1px 8px oklch(0 0 0 / 0.5)` for readability against bright shader
2. **Gold accent bar** — 4px tall, 40% container width, `bg-gradient-1`, `rounded-full`, `mx-auto`, `mt-6 mb-6`
3. **Pronunciation line** — centered, 0.875rem (14px) Space Mono, `text-gradient-8/80`, `text-balance`, with same text-shadow (shader still bright at this height)
4. **Diamond ◆** — 1.25rem (20px), `text-gradient-1`, `mx-auto`, `mt-8 mb-8`, no text-shadow (thick glyph, gold against shader is acceptable)
5. **Personal intro** — flush-left, 1.5rem (24px), Lora medium 500, `text-gradient-8`, `text-balance`, no text-shadow (lower in hero, gradient overlay provides dark backing)
6. **Value proposition** — flush-left, 1rem (16px), Space Mono, `text-gradient-8/80`, `text-pretty`, `mt-6`, no text-shadow

### Layout flow (mobile)
- Title drops to 2.75rem (44px)
- Accent bar thins to 3px, widens to 60% width
- Pronunciation drops to 0.75rem
- Diamond drops to 1rem
- Intro drops to 1.125rem
- Value prop drops to 0.9375rem
- All margins scale down ~25%

### Seam
- The layout transitions from centered (masthead zone) to flush-left (narrative zone). The diamond ◆ is the pivot point where alignment changes.

### Text-shadow
- Retained on the centered masthead elements (title, pronunciation) where the gradient overlay is thinnest and the shader shines brightest. Without shadow, cream text (L=0.88) on shader colors (L=0.82-0.92) has near-zero contrast.
- Removed from the flush-left narrative zone (intro, value prop) where the gradient overlay provides sufficient dark backing (effective background L≈0.67 to 0.248).

### Modules modified
- Only `src/pages/index.astro` — the hero section markup. No schema, data fetching, or build pipeline changes.

## Testing Decisions

- **Seam**: `astro build` verifies no TypeScript errors and page generation. This is the highest existing seam — no test framework is installed.
- **Manual verification**: Developer opens the homepage and verifies:
  - Desktop: centered masthead, gold bar, pronunciation, diamond, flush-left narrative
  - Mobile: all elements scale down correctly, single column, readable
  - Build passes with no warnings
- **Prior art**: No existing tests in the codebase.

## Out of Scope

- Changes to the Shader, nav, footer, or any non-hero element
- Adding a test framework
- Accessibility improvements (tracked separately in `.scratch/web-interface-fixes/spec.md`)
- Palette cleanup (gradient-2, gradient-3, gradient-6 are identical duplicates — flagged but out of scope for this change)

## Further Notes

- "Dash" is short for "Dasharath," an informal name. "Hardeep Dilip Shetty" is the full legal name.
- The double space after "Skald" in the definition is intentional — mirrors dictionary convention of separating headword from pronunciation.
