# SkaldByDash

Personal blog of Hardeep Dilip Shetty ("Dash") — writing in public about the
software he is learning to build, and what made it click. Built with Astro 7
(static output), Tailwind 4, and React for the hero shader.

Live at <https://skalddash.dev> (domain pending — see `SITE_URL` below).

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

## Setting the domain

Canonical URLs, Open Graph images, the sitemap, RSS and `robots.txt` all need an
absolute origin. It comes from `SITE_URL`:

```sh
cp .env.example .env   # then set SITE_URL=https://your-domain.dev
```

If `SITE_URL` is unset the build falls back to `https://skalddash.dev` and prints
a warning. Deploying without setting it means every shared link and every
canonical URL points at the wrong domain.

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
├── layouts/        Base (chrome, meta) + PostLayout (article, prose, author bar)
├── lib/
│   ├── posts.ts    Posts, tags, dates, read time — single source of truth
│   ├── site.ts     Name, bio, GitHub/Resume/Email links, share UTM params
│   ├── seo.ts      Canonical paths, og:image paths, BlogPosting JSON-LD
│   ├── theme.ts    OKLCH -> hex so the palette can be reused outside CSS
│   └── og.ts       Satori + resvg social card renderer
├── pages/          Routes, RSS, 404, /og/*.png, /share (dev only)
└── styles/         Tailwind theme + global CSS
```

## Where to edit your links

`src/lib/site.ts` is the only place. It holds:

- `LINKS.github`, `LINKS.resume`, `LINKS.email` — used by the author bar under
  every post and by the JSON-LD author/publisher blocks. **These are placeholders
  right now.**
- `AUTHOR.bio` — the one-line bio in the author bar.
- `SHARE_UTM` — the `utm_source`/`utm_medium` stamped on shared links.

## Social cards

Every published post gets a 1200x630 PNG at `/og/<post-id>.png`, generated at
build time by `src/pages/og/[...slug].png.ts` (satori for layout, resvg for
rasterising). Post pages point `og:image` and `twitter:image` at it; everything
else falls back to `public/og-default.jpg`.

- Fonts are read from the installed `@fontsource` packages, so the build never
  needs the network. `.woff` specifically, because satori cannot parse `.woff2`.
  That is why `@fontsource/lora` (static weights) is a devDependency alongside
  the variable package the site itself uses.
- The card palette is converted from the same OKLCH tokens as the CSS, in
  `src/lib/theme.ts`. Do not retype hex values.
- Drafts get no card, because the route builds from `getPosts()`.

## LinkedIn share kit

`pnpm dev` then open `/share`. Dev-only: the route returns no paths outside
`dev`, so it is not written to `dist/` at all. For each post it shows the exact
card PNG with a download button, a plain post draft, and a first-comment link
with UTM parameters.

## Conventions

- Everything that reads the content collection goes through `src/lib/posts.ts`
  so sorting, draft filtering, tag slugs, and date formatting stay consistent.
- Social cards are generated from that same data, so a draft can never leak
  through an image even if someone forgets to check the HTML.
- Dates render in UTC so a post's published date does not shift with the build
  machine's timezone.
- Internal links use trailing slashes to match the canonical URLs and sitemap.
- UI sound effects (`cuelume`) are only attached to elements that do not
  navigate, because navigation tears down the AudioContext mid-sound.

Deployment is static — `dist/` can be served by any host.
