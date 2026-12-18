/**
 * Site-wide identity and links.
 *
 * This is the single place to edit when a URL or a bio line changes. Nothing
 * else in the codebase should hardcode the author's links.
 */

export const SITE = {
  name: "SkaldByDash",
  /** Served from `SITE_URL`; used when a build runs without it. */
  fallbackUrl: "https://skaldbydash.pages.dev",
  tagline: "Dash writing in public about the software he is learning to build.",
  description:
    "SkaldByDash is Hardeep 'Dash' Shetty writing in public about what he builds, the ideas he explores, the mistakes he makes, and how he solves them.",
  /** Shown on generated OG cards, bottom-right. */
  domainLabel: "skaldbydash.pages.dev",
} as const;

export const AUTHOR = {
  name: "Hardeep Dilip Shetty",
  shortName: "Dash",
  /**
   * One line, shown in the author bar under every post. Keep it concrete and
   * free of adjectives.
   */
  bio: "Early-career engineer writing about what I build, the ideas I explore, the mistakes I make, and how I solve them.",
} as const;

/**
 * Author links. To showcase a resume live, drop your PDF at
 * `public/resume.pdf` and set `resume: '/resume.pdf'`.
 */
export const LINKS: {
  github: string;
  linkedin: string;
  resume: string | null;
  email: string;
} = {
  github: "https://github.com/Dashetty",
  linkedin: "https://www.linkedin.com/in/hardeep-dilip-shetty-aa5587396",
  resume: "/HARDEEP_DILIP_SHETTY_RESUME.pdf",
  email: "hardeep.d.shetty@gmail.com",
};

/** `mailto:` target for the author bar and JSON-LD. */
export const MAILTO = `mailto:${LINKS.email}`;

/**
 * UTM parameters for links shared by hand. Kept in one place so every share
 * uses the same attribution.
 */
export const SHARE_UTM = {
  source: "linkedin",
  medium: "social",
} as const;

/** Appends the share UTM parameters to a canonical post URL. */
export function withShareUtm(url: string | URL): string {
  const target = new URL(url);
  target.searchParams.set("utm_source", SHARE_UTM.source);
  target.searchParams.set("utm_medium", SHARE_UTM.medium);
  return target.href;
}

/** Shown at the top of the home page's Recent Writing sheet. */
export const CURRENTLY_EXPLORING = {
  label: "Currently exploring",
  topic: "Harness Leaderboard by joelniklaus",
} as const;
