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
The clickable tag UI on the homepage that toggles which Writing items are visible. "All" is the reset state, not a Tag.

**All**:
The default/clear state of the Tag filter — shows all Writing. Not a Tag.

**Fontsource**:
An npm-based font self-hosting library. Lora (variable) and Space Mono are installed as `@fontsource-variable/lora` and `@fontsource/space-mono` respectively. Replaces the former Google Fonts CDN approach.

**Cuelume**:
A lightweight (~2KB) synthesized sound effects library using the Web Audio API. Initialized in `Base.astro` via `import { bind } from 'cuelume'; bind()`. Three custom sounds are mapped:
- `bloom` — nav link press (Home, Writing, About)
- `success` — writing post link press
- `droplet` — tag element press (filter buttons, tag cloud, tag badges)
