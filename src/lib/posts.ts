import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'writing'>;

/** Words per minute used for the read-time estimate. */
const WORDS_PER_MINUTE = 200;

/**
 * Posts for the current environment, newest first.
 *
 * Drafts are kept in `dev` so they can be previewed, and dropped from
 * production builds so an unpublished post can never ship by accident.
 */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection(
    'writing',
    (entry) => !import.meta.env.PROD || !entry.data.draft,
  );

  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

/** Stable, URL-safe form of a tag: "Distributed Systems" -> "distributed-systems". */
export function tagSlug(tag: string): string {
  return tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface TagSummary {
  tag: string;
  slug: string;
  count: number;
}

/** Every tag in use, most-used first, with the slug its page lives at. */
export function getTags(posts: Post[]): TagSummary[] {
  const counts = new Map<string, number>();

  for (const post of posts) {
    for (const tag of post.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, slug: tagSlug(tag), count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/**
 * Dates are rendered at build time, so the build machine's timezone decides
 * what calendar day a `pubDate` lands on. Pinning to UTC keeps the published
 * date stable no matter where the site is built.
 */
export function formatDate(date: Date, style: 'short' | 'long' = 'short'): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

/** Estimated reading time in whole minutes, minimum 1. */
export function readingTime(body: string | undefined): number {
  if (!body) return 1;

  const prose = body
    // MDX imports/exports are not prose.
    .replace(/^(import|export)\s.+$/gm, '')
    // Fenced code blocks are read, not counted.
    .replace(/```[\s\S]*?```/g, '');

  const words = prose.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
