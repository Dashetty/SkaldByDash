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
The full visual section at the top of the homepage, composed of the Shader background, gradient overlay, and site title/subtitle text.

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
A GPU-friendly `transform: scaleX(0 → 1)` underline on nav links, gated behind `@media (hover: hover) and (pointer: fine)`. The hover color change to brown was removed — nav items stay cream colored on hover.

**Sticky footer**:
The footer uses a flexbox sticky footer pattern — `body { display: flex; flex-direction: column; min-height: 100vh }` + `main { flex: 1 }` — ensuring the footer stays at the viewport bottom even on pages with short content.
