# SkaldByDash

Personal blog of Hardeep Dilip Shetty ("Dash") — technical writing on distributed
systems, Rust, and the craft of building. Built with Astro 7 (static output),
Tailwind 4, and React for the hero shader.

Live at <https://skalddash.dev>.

## Requirements

- Node `>=22.12.0`
- pnpm `12.28.0` (pinned via `packageManager`; run `corepack enable` once)

## Commands

| Command           | Action                                    |
| :---------------- | :---------------------------------------- |
| `pnpm install`    | Install dependencies                      |
| `pnpm dev`        | Dev server at `localhost:4321`            |
| `pnpm build`      | Production build to `./dist/`             |
| `pnpm preview`    | Preview the production build              |
| `pnpm check`      | Type-check `.astro`, `.ts`, and content   |

The dev server runs in the background: `pnpm astro dev status | logs | stop`.

## Writing a post

Posts live in `src/content/writing/` as `.md` or `.mdx`:

```yaml
---
title: 'A Title'
description: 'One sentence that shows up in listings, RSS, and social cards.'
pubDate: 2026-07-27
tags: ['rust', 'distributed-systems']
draft: false
---

Body text.
```

- `draft: true` keeps a post visible in `pnpm dev` and out of production builds.
- `tags` are free-form. Each one gets a page at `/tags/<slugified-tag>/`.
- Read time is computed from the body at 200 wpm.

## Project layout

```
src/
├── components/     Hero shader (React island)
├── content/writing/ Posts
├── layouts/        Base (chrome, meta) + PostLayout (article, prose styles)
├── lib/posts.ts    Posts, tags, dates, read time — single source of truth
├── pages/          Routes, RSS, 404
└── styles/         Tailwind theme + global CSS
```

## Conventions

- Everything that reads the content collection goes through `src/lib/posts.ts`
  so sorting, draft filtering, tag slugs, and date formatting stay consistent.
- Dates render in UTC so a post's published date does not shift with the build
  machine's timezone.
- Internal links use trailing slashes to match the canonical URLs and sitemap.
- UI sound effects (`cuelume`) are only attached to elements that do not
  navigate, because navigation tears down the AudioContext mid-sound.

Deployment is static — `dist/` can be served by any host.
