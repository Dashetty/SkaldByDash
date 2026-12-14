import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import type { ReactNode } from "react";
import { formatDate, readingTime, type Post } from "./posts";
import { AUTHOR, SITE } from "./site";
import { palette, withAlpha } from "./theme";

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

/** Longest title the card can hold at three lines without shrinking the type. */
const MAX_TITLE_CHARS = 116;
const MAX_TAGS = 3;

const require_ = createRequire(path.join(process.cwd(), "package.json"));
const astroRequire = createRequire(require_.resolve("astro/package.json"));

interface LoadedFont {
  name: string;
  data: Buffer;
  weight: 400 | 600 | 700;
  style: "normal";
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
      {
        specifier: "@fontsource/lora/files/lora-latin-600-normal.woff",
        name: "Lora",
        weight: 600,
      },
      {
        specifier:
          "@fontsource/space-mono/files/space-mono-latin-400-normal.woff",
        name: "Space Mono",
        weight: 400,
      },
      {
        specifier:
          "@fontsource/space-mono/files/space-mono-latin-700-normal.woff",
        name: "Space Mono",
        weight: 700,
      },
    ] as const;

    return Promise.all(
      sources.map(async ({ specifier, name, weight }) => ({
        name,
        weight,
        style: "normal" as const,
        data: await readFile(require_.resolve(specifier)),
      }))
    );
  })();

  return fontCache;
}

type Style = Record<string, string | number>;

/** Satori takes React elements; building them by hand keeps JSX out of `.ts`. */
function el(type: string, style: Style, children?: ReactNode): ReactNode {
  return { type, props: { style, children } } as unknown as ReactNode;
}

function elProps(
  type: string,
  props: Record<string, unknown>,
  children?: ReactNode
): ReactNode {
  return { type, props: { ...props, children } } as unknown as ReactNode;
}

function clampTitle(title: string): string {
  if (title.length <= MAX_TITLE_CHARS) return title;

  const cut = title.slice(0, MAX_TITLE_CHARS);
  const lastSpace = cut.lastIndexOf(" ");

  return `${(lastSpace > 60 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

function buildBrand(domainText: string): ReactNode {
  const brand = el(
    "div",
    { display: "flex", alignItems: "baseline", gap: 14 },
    [
      el(
        "div",
        {
          fontFamily: "Lora",
          fontWeight: 600,
          fontSize: 32,
          color: palette.gradient8,
        },
        "Skald"
      ),
      el(
        "div",
        {
          fontFamily: "Space Mono",
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: 3,
          color: palette.gradient1,
        },
        "BYDASH"
      ),
    ]
  );

  const domain = el(
    "div",
    {
      fontFamily: "Space Mono",
      fontSize: 18,
      letterSpacing: 1,
      color: palette.gradient5,
    },
    domainText
  );

  return el(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      width: "100%",
    },
    [brand, domain]
  );
}

function buildTree(post: Post): ReactNode {
  const { title, description, tags, pubDate } = post.data;
  const visibleTags = tags.slice(0, MAX_TAGS);
  const meta = `${AUTHOR.shortName} · ${formatDate(pubDate)} · ${readingTime(post.body)} min read`;
  const titleFontSize = title.length <= 36 ? 64 : 54;

  const header = buildBrand(SITE.domainLabel);

  const titleBlock = el(
    "div",
    { display: "flex", flexDirection: "column", width: "100%" },
    [
      el("div", {
        width: 64,
        height: 4,
        backgroundColor: palette.gradient1,
        borderRadius: 2,
        marginBottom: 28,
      }),
      el(
        "div",
        {
          fontFamily: "Lora",
          fontWeight: 600,
          fontSize: titleFontSize,
          lineHeight: 1.14,
          letterSpacing: -0.5,
          color: palette.gradient8,
          maxWidth: 960,
          lineClamp: 3,
        },
        clampTitle(title)
      ),
      el(
        "div",
        {
          fontFamily: "Space Mono",
          fontWeight: 400,
          fontSize: 22,
          lineHeight: 1.48,
          color: palette.gradient5,
          maxWidth: 900,
          marginTop: 22,
          lineClamp: 2,
        },
        description
      ),
    ]
  );

  const tagChips = el(
    "div",
    { display: "flex", alignItems: "center", gap: 12 },
    visibleTags.map((tag) =>
      el(
        "div",
        {
          display: "flex",
          fontFamily: "Space Mono",
          fontSize: 17,
          letterSpacing: 1.5,
          color: palette.gradient6,
          border: `1px solid ${withAlpha(palette.gradient6, 0.42)}`,
          borderRadius: 6,
          padding: "6px 14px",
        },
        // Uppercased here rather than with `text-transform`, which satori does
        // not guarantee to honour.
        tag.toUpperCase()
      )
    )
  );

  const metaLine = el(
    "div",
    {
      fontFamily: "Space Mono",
      fontSize: 18,
      letterSpacing: 0.8,
      color: palette.gradient5,
    },
    meta
  );

  const footer = el(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      width: "100%",
      borderTop: `1px solid ${withAlpha(palette.gradient6, 0.16)}`,
      paddingTop: 26,
    },
    [tagChips, metaLine]
  );

  return el(
    "div",
    {
      display: "flex",
      position: "relative",
      width: OG_WIDTH,
      height: OG_HEIGHT,
      boxSizing: "border-box",
      padding: 24,
      backgroundColor: palette.gradient7,
      backgroundImage:
        "radial-gradient(circle at 88% 12%, rgba(206, 162, 88, 0.14), transparent 55%)",
    },
    el(
      "div",
      {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        padding: "48px 56px",
        border: `1px solid ${withAlpha(palette.gradient6, 0.18)}`,
        borderRadius: 8,
      },
      [header, titleBlock, footer]
    )
  );
}

async function buildSiteTree(): Promise<ReactNode> {
  const heroPath = path.join(process.cwd(), "src/assets/hero-inkdrum.png");
  const sharp = astroRequire("sharp") as (input: string) => {
    extract: (region: {
      left: number;
      top: number;
      width: number;
      height: number;
    }) => {
      resize: (
        w: number,
        h: number
      ) => {
        jpeg: (opts: { quality: number }) => {
          toBuffer: () => Promise<Buffer>;
        };
      };
    };
  };

  // Crop the 4000x3000 inkdrum print to 1.9:1 framing clouds, shoreline, and silhouette.
  const backdropBuf = await sharp(heroPath)
    .extract({ left: 0, top: 820, width: 4000, height: 2100 })
    .resize(OG_WIDTH, OG_HEIGHT)
    .jpeg({ quality: 82 })
    .toBuffer();

  const backdropSrc = `data:image/jpeg;base64,${backdropBuf.toString("base64")}`;

  return el(
    "div",
    {
      display: "flex",
      position: "relative",
      width: OG_WIDTH,
      height: OG_HEIGHT,
      backgroundColor: palette.gradient7,
    },
    [
      elProps("img", {
        src: backdropSrc,
        width: OG_WIDTH,
        height: OG_HEIGHT,
        style: {
          position: "absolute",
          top: 0,
          left: 0,
          width: OG_WIDTH,
          height: OG_HEIGHT,
          objectFit: "cover",
        },
      }),
      el("div", {
        position: "absolute",
        top: 0,
        left: 0,
        width: OG_WIDTH,
        height: OG_HEIGHT,
        backgroundImage:
          "linear-gradient(180deg, rgba(42,31,14,0.74) 0%, rgba(42,31,14,0.46) 48%, rgba(42,31,14,0.94) 100%)",
      }),
      el(
        "div",
        {
          display: "flex",
          position: "relative",
          width: "100%",
          height: "100%",
          boxSizing: "border-box",
          padding: 24,
        },
        el(
          "div",
          {
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            boxSizing: "border-box",
            padding: "48px 56px",
            border: "1px solid rgba(226, 214, 193, 0.18)",
            borderRadius: 8,
          },
          [
            buildBrand(SITE.domainLabel),
            el(
              "div",
              { display: "flex", flexDirection: "column", maxWidth: 820 },
              [
                el(
                  "div",
                  {
                    fontFamily: "Lora",
                    fontWeight: 600,
                    fontSize: 68,
                    lineHeight: 1.08,
                    letterSpacing: -1,
                    color: palette.gradient8,
                  },
                  SITE.name
                ),
                el(
                  "div",
                  {
                    fontFamily: "Space Mono",
                    fontWeight: 400,
                    fontSize: 23,
                    lineHeight: 1.45,
                    color: withAlpha(palette.gradient8, 0.88),
                    marginTop: 18,
                  },
                  "Skald /skôld/ - n. A Viking poet who chronicled events in verse."
                ),
              ]
            ),
            el(
              "div",
              {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                borderTop: "1px solid rgba(226, 214, 193, 0.18)",
                paddingTop: 22,
                fontFamily: "Space Mono",
                fontSize: 18,
                color: palette.gradient8,
              },
              [
                el(
                  "div",
                  { color: palette.gradient8 },
                  "Hardeep 'Dash' Shetty"
                ),
                el(
                  "div",
                  { color: palette.gradient1, letterSpacing: 0.6 },
                  "Applied AI · Full-Stack · Notes in Public"
                ),
              ]
            ),
          ]
        )
      ),
    ]
  );
}

async function renderSvgToPng(
  tree: ReactNode
): Promise<Uint8Array<ArrayBuffer>> {
  const fonts = await loadFonts();

  const svg = await satori(tree, {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    fonts,
    embedFont: true,
  });

  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: OG_WIDTH },
    font: { loadSystemFonts: false },
  });

  // Copied into a fresh view so the bytes are a plain ArrayBuffer-backed
  // Uint8Array, which is what `Response` accepts as a body.
  return new Uint8Array(resvg.render().asPng());
}

/**
 * Renders a single 1200x630 PNG for a post. Called at build time from
 * `src/pages/og/[...slug].png.ts` — nothing here runs in a browser.
 */
export async function renderOgImage(
  post: Post
): Promise<Uint8Array<ArrayBuffer>> {
  return renderSvgToPng(buildTree(post));
}

/**
 * Renders the 1200x630 site-wide social preview card for non-post pages
 * (home, writing index, about, tags).
 */
export async function renderSiteOgImage(): Promise<Uint8Array<ArrayBuffer>> {
  return renderSvgToPng(await buildSiteTree());
}
