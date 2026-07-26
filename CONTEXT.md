# SkaldByDash

A technical blog about distributed systems, Rust, and the tools we build. Long-form, journey-oriented writing.

## Language

**Writing**:
A published piece of long-form technical content. Every Writing has a title, description, publication date, and one or more Tags.
_Avoid_: Post, article, blog entry

**Shader**:
The Paper Warp WebGL visual effect in the Hero background. Continuously animated.
_Avoid_: Hero background, warp effect

**Hero**:
The full visual section at the top of the homepage. Composed of the Shader background, gradient overlay, and two lines of text: the site title ("SkaldByDash") and the skald definition. As of July 26, the welcome, name, and bio lines were removed — the bio lives exclusively on the About page. The definition has `mb-16` spacing for breathing room before Recent Writing.

**Tag**:
A flat (non-hierarchical) metadata label attached to Writing for categorization and filtering.

**Tag filter**:
The clickable tag UI on the homepage that toggles which Writing items are visible. "All" is the reset state, not a Tag. Tag filter buttons are `<button>` elements (same-page interaction) and are the only elements with cuelume sound effects — they don't navigate away, so sounds complete naturally.

**All**:
The default/clear state of the Tag filter — shows all Writing. Not a Tag. Has `data-cuelume-release="release"` for a pointerup sound.

**Fontsource**:
An npm-based font self-hosting library. Lora (variable) and Space Mono are installed as `@fontsource-variable/lora` and `@fontsource/space-mono` respectively. Replaces the former Google Fonts CDN approach.

**Cuelume**:
A lightweight (~2KB) synthesized sound effects library using the Web Audio API. Initialized in `Base.astro` via `import { bind } from 'cuelume'; bind()`. Sound effects are only used on elements that don't cause page navigation — tag filter buttons on the homepage. Navigation elements (nav links, writing post links, tag links) do NOT have sounds because the AudioContext is destroyed on page navigation.

**Nav-link hover underline**:
A GPU-friendly `transform: scaleX(0 → 1)` underline on nav links, gated behind `@media (hover: hover) and (pointer: fine)`. The hover color change to brown was removed — nav items stay cream colored on hover. On the home page (`.home-page`), the underline is hidden via `display: none` because the golden color is invisible against the Paper Warp shader's gold tones.

**Nav-link hover press**:
Nav links have `hover:scale-[0.96]` (tactile compression) and `hover:brightness-125` (subtle glow) on hover, alongside the golden underline. Uses Tailwind's `transition` utility.

**Sticky footer**:
The footer uses a flexbox sticky footer pattern — `body { display: flex; flex-direction: column; min-height: 100vh }` + `main { flex: 1 }` — ensuring the footer stays at the viewport bottom even on pages with short content.

**Easing system**:
Two custom easing curves are defined in `:root`:
- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` — strong deceleration for entrance animations (hero, shader, post fade-ins)
- `--ease-ui: cubic-bezier(.4, 0, .2, 1)` — fast-start/soft-landing for UI interactions (nav underline, tag hover, prose link color)
- Tag button press uses 120ms for transform, UI moves use 200-300ms.

**Skip link**:
A skip-to-content link is the first focusable element in `Base.astro`, targeting `#main-content`. Hidden by default (`sr-only`), visible on keyboard focus.
