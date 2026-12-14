/**
 * OKLCH -> sRGB hex.
 *
 * The palette lives in `src/styles/global.css` as OKLCH custom properties
 * (see `docs/adr/0001-oklch-warm-earth-palette.md`). Satori and resvg only
 * understand hex/RGB, so the tokens are converted here instead of being
 * duplicated by hand — retyping the values is how palettes drift.
 */

/** The OKLCH values from `@theme` in global.css, kept in one list. */
const TOKENS = {
  gradient1: [0.755, 0.115, 82],
  gradient2: [0.704, 0.074, 80],
  gradient3: [0.704, 0.074, 80],
  gradient4: [0.344, 0.053, 71],
  gradient5: [0.65, 0.065, 82],
  gradient6: [0.704, 0.074, 80],
  gradient7: [0.248, 0.033, 77],
  gradient8: [0.88, 0.047, 81],
} as const satisfies Record<string, readonly [number, number, number]>;

/**
 * OKLCH (D65) to sRGB hex.
 *
 * Matrices are the standard OKLab -> linear sRGB ones used by the CSS Color 4
 * spec, followed by the sRGB transfer function.
 */
export function oklchToHex(l: number, c: number, hueDegrees: number): string {
  const hue = (hueDegrees * Math.PI) / 180;
  const a = c * Math.cos(hue);
  const b = c * Math.sin(hue);

  const lPrime = l + 0.3963377774 * a + 0.2158037573 * b;
  const mPrime = l - 0.1055613458 * a - 0.0638541728 * b;
  const sPrime = l - 0.0894841775 * a - 1.2914855480 * b;

  const l3 = lPrime ** 3;
  const m3 = mPrime ** 3;
  const s3 = sPrime ** 3;

  const r = 4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
  const g = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
  const bl = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.7076147010 * s3;

  const channel = (value: number) => {
    const clamped = Math.min(1, Math.max(0, value));
    const encoded =
      clamped <= 0.0031308
        ? 12.92 * clamped
        : 1.055 * clamped ** (1 / 2.4) - 0.055;
    return Math.round(encoded * 255)
      .toString(16)
      .padStart(2, '0');
  };

  return `#${channel(r)}${channel(g)}${channel(bl)}`;
}

/** Palette as hex, ready for satori styles and SVG fills. */
export const palette = Object.fromEntries(
  Object.entries(TOKENS).map(([name, [l, c, h]]) => [name, oklchToHex(l, c, h)]),
) as Record<keyof typeof TOKENS, string>;

/** Adds transparency to a palette hex, e.g. for hairlines over the card. */
export function withAlpha(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/** The palette token names, in case a caller needs to iterate. */
export type PaletteToken = keyof typeof palette;
