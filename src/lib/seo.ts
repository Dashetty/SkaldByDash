import type { Post } from './posts';
import { AUTHOR, SITE } from './site';

/** Resolves a root-relative path against the configured origin. */
export function absoluteUrl(pathname: string, site?: URL | string): string {
  return new URL(pathname, site ?? SITE.fallbackUrl).href;
}

/** Canonical path of a post, trailing slash included. */
export function postPath(post: Post): string {
  return `/writing/${post.id}/`;
}

/** Build-time generated social card for a post. */
export function ogImagePath(post: Post): string {
  return `/og/${post.id}.png`;
}

interface BlogPostingInput {
  post: Post;
  site?: URL | string;
}

/**
 * schema.org BlogPosting for a single post.
 *
 * Search engines want one canonical author, real ISO dates, and the same image
 * that the Open Graph tags advertise, so all three are derived here rather than
 * retyped in the template.
 */
export function buildBlogPostingJsonLd({ post, site }: BlogPostingInput) {
  const { title, description, pubDate, updatedDate, tags } = post.data;

  const url = absoluteUrl(postPath(post), site);
  const authorUrl = absoluteUrl('/', site);

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: [absoluteUrl(ogImagePath(post), site)],
    datePublished: pubDate.toISOString(),
    dateModified: (updatedDate ?? pubDate).toISOString(),
    inLanguage: 'en',
    ...(tags.length > 0 ? { keywords: tags.join(', ') } : {}),
    author: {
      '@type': 'Person',
      name: AUTHOR.name,
      alternateName: AUTHOR.shortName,
      url: authorUrl,
      description: AUTHOR.bio,
    },
    publisher: {
      '@type': 'Person',
      name: AUTHOR.name,
      alternateName: AUTHOR.shortName,
      url: authorUrl,
    },
  };
}

/**
 * JSON.stringify plus `<` escaping: a post title containing `</script>` would
 * otherwise close the tag and break the page.
 */
export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
