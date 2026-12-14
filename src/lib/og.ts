import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import type { ReactNode } from 'react';
import { formatDate, readingTime, type Post } from './posts';
import { SITE } from './site';
import { palette, withAlpha } from './theme';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

/** Longest title the card can hold at three lines without shrinking the type. */
const MAX_TITLE_CHARS = 116;
const MAX_TAGS = 3;

const require_ = createRequire(path.join(process.cwd(), 'package.json'));

interface LoadedFont {
  name: string;
  data: Buffer;
  weight: 400 | 600 | 700;
  style: 'normal';
}

/**
 * Reads the font files straight out of the installed @fontsource packages, so
 * a build never depends on the network. `.woff` is used because satori cannot
 * parse the `.woff2` that the variable-font package ships.
 */
let fontCache: Promise<LoadedFont[]> | null = null;

function loadFonts(): Promise<LoadedFont[]> {
  fontCache ??= (async () => {
    const sources = [
      { specifier: '@fontsource/lora/files/lora-latin-600-normal.woff', name: 'Lora', weight: 600 },
      { specifier: '@fontsource/space-mono/files/space-mono-latin-400-normal.woff', name: 'Space Mono', weight: 400 },
      { specifier: '@fontsource/space-mono/files/space-mono-latin-700-normal.woff', name: 'Space Mono', weight: 700 },
    ] as const;

    return Promise.all(
      sources.map(async ({ specifier, name, weight }) => ({
        name,
        weight,
        style: 'normal' as const,
        data: await readFile(require_.resolve(specifier)),
      })),
    );
  })();

  return fontCache;
}

type Style = Record<string, string | number>;

/** Satori takes React elements; building them by hand keeps JSX out of `.ts`. */
function el(type: string, style: Style, children?: ReactNode): ReactNode {
  return { type, props: { style, children } } as unknown as ReactNode;
}

function clampTitle(title: string): string {
  if (title.length <= MAX_TITLE_CHARS) return title;

  const cut = title.slice(0, MAX_TITLE_CHARS);
  const lastSpace = cut.lastIndexOf(' ');

  return `${(lastSpace > 60 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

function buildTree(post: Post): ReactNode {
  const { title, tags, pubDate } = post.data;
  const visibleTags = tags.slice(0, MAX_TAGS);
  const meta = `${formatDate(pubDate)} · ${readingTime(post.body)} min read`;

  const brand = el(
    'div',
    { display: 'flex', alignItems: 'baseline', gap: 14 },
    [
      el('div', { fontFamily: 'Lora', fontWeight: 600, fontSize: 34, color: palette.gradient8 }, 'Skald'),
      el(
        'div',
        {
          fontFamily: 'Space Mono',
          fontWeight: 700,
          fontSize: 20,
          letterSpacing: 3,
          color: palette.gradient1,
        },
        'BYDASH',
      ),
    ],
  );

  const domain = el(
    'div',
    { fontFamily: 'Space Mono', fontSize: 19, letterSpacing: 1, color: palette.gradient5 },
    SITE.domainLabel,
  );

  const header = el(
    'div',
    { display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' },
    [brand, domain],
  );

  const titleBlock = el('div', { display: 'flex', flexDirection: 'column' }, [
    el('div', {
      width: 76,
      height: 6,
      backgroundColor: palette.gradient1,
      borderRadius: 3,
      marginBottom: 38,
    }),
    el(
      'div',
      {
        fontFamily: 'Lora',
        fontWeight: 600,
        fontSize: 58,
        lineHeight: 1.16,
        letterSpacing: -0.5,
        color: palette.gradient8,
        maxWidth: 960,
        lineClamp: 3,
      },
      clampTitle(title),
    ),
  ]);

  const tagChips = el(
    'div',
    { display: 'flex', alignItems: 'center', gap: 12 },
    visibleTags.map((tag) =>
      el(
        'div',
        {
          display: 'flex',
          fontFamily: 'Space Mono',
          fontSize: 19,
          letterSpacing: 1.5,
          color: palette.gradient6,
          border: `1px solid ${withAlpha(palette.gradient6, 0.45)}`,
          borderRadius: 6,
          padding: '7px 15px',
        },
        // Uppercased here rather than with `text-transform`, which satori does
        // not guarantee to honour.
        tag.toUpperCase(),
      ),
    ),
  );

  const metaLine = el(
    'div',
    { fontFamily: 'Space Mono', fontSize: 19, letterSpacing: 1, color: palette.gradient5 },
    meta,
  );

  const footer = el(
    'div',
    { display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' },
    [tagChips, metaLine],
  );

  return el(
    'div',
    {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      width: OG_WIDTH,
      height: OG_HEIGHT,
      // Satori sizes boxes as content-box unless told otherwise, so without
      // this the padding pushes the footer off the canvas.
      boxSizing: 'border-box',
      padding: '76px 80px',
      backgroundColor: palette.gradient7,
    },
    [header, titleBlock, footer],
  );
}

/**
 * Renders a single 1200x630 PNG. Called at build time from the
 * `src/pages/og/[...slug].png.ts` endpoint — nothing here runs in a browser.
 */
export async function renderOgImage(post: Post): Promise<Uint8Array<ArrayBuffer>> {
  const fonts = await loadFonts();

  const svg = await satori(buildTree(post), {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    fonts,
    embedFont: true,
  });

  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: OG_WIDTH },
    font: { loadSystemFonts: false },
  });

  // Copied into a fresh view so the bytes are a plain ArrayBuffer-backed
  // Uint8Array, which is what `Response` accepts as a body.
  return new Uint8Array(resvg.render().asPng());
}
