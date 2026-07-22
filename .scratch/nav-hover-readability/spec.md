# Nav hover readability

Status: ready-for-agent

## Problem Statement

Hovering over a nav link changes its text color from cream (`text-gradient-8`, luminance 0.88) to gold (`text-gradient-1`, luminance 0.755). The gold is both darker and significantly more saturated (chroma 0.047 → 0.115) than the resting state, making nav text hard to read when hovered — especially against the dark background and the multi-layer `nav-link` text-shadow. The user also isn't sure the text-shadow is providing meaningful separation from the Shader background.

## Solution

Replace the gold hover color with a simple opacity transition (`hover:opacity-70`) so the nav link signal is interactive without a jarring hue/saturation/luminance shift. Optionally reduce or remove the `nav-link` text-shadow if readability against the Shader remains acceptable.

## User Stories

1. As a reader, I want nav items to remain clearly readable when I hover over them, so that I can confidently navigate the site.
2. As a reader, I want to see a clear visual signal that a nav item is interactive, without the text becoming harder to read.
3. As a reader, I want the nav text to be legible against the Hero's Shader background, regardless of which nav item I'm hovering.
4. As a developer, I want the nav hover state to use a simple, predictable CSS property (opacity) rather than a color swap that introduces chroma and luminance changes.
5. As a developer, I want the text-shadow utility to be justified — either it provides measurable readability value or it should be removed.

## Implementation Decisions

- **Nav hover (inverted)**: Resting state uses `text-gradient-1` (gold, `oklch(0.755 0.115 82)`). Hover state uses `text-gradient-8` (cream, `oklch(0.88 0.047 81)`). The text brightens on interaction — the natural direction for a hover signal.
- **Nav font size**: Increased from `text-sm` (14px) to `text-base` (16px). Nav link gap widened from `gap-8` to `gap-10` to match the larger text.
- **Hover transition**: `transition-opacity` will be added alongside the existing `transition-colors` (or replace it, since only `color` would remain and `opacity` needs its own transition). The duration and easing will match the existing `transition-colors` defaults.
- **Text-shadow**: The `nav-link` utility's three-layer shadow (`0 1px 2px oklch(0 0 0 / 0.6), 0 2px 6px oklch(0 0 0 / 0.3), 0 4px 12px oklch(0 0 0 / 0.15)`) should be reduced to a single lighter layer or removed entirely. The decision will be made by testing: remove it first, then verify nav text readability against the Shader at rest and on hover. If readability degrades, reintroduce a single light layer.
- **Modules modified**: The shared layout template (`Base.astro`) and the global stylesheet (`global.css`) — these are the only two files that own nav structure and nav styling respectively. No schema, no logic, no API changes.

## Testing Decisions

This is a visual-only, CSS-only change. The codebase has no test infrastructure (no test runner, no test files). The appropriate seam is:

- **Build verification**: `npm run build` must pass without errors or warnings.
- **Manual visual verification** (developer-in-loop): Open the homepage, hover each nav link (Home, Writing, About), confirm text stays readable and the opacity transition is smooth. If text-shadow is removed, also verify readability against the Shader.

No automated test is meaningful for this change.

## Out of Scope

- Changes to nav layout, spacing, font size, or font family.
- Changes to the Header's `bg-transparent` or fixed positioning.
- Changes to the Shader, Hero, or any other visual element.
- Adding a test framework to the project.
