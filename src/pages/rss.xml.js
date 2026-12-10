import rss from '@astrojs/rss';
import { getPosts } from '../lib/posts';

export async function GET(context) {
  const posts = await getPosts();

  return rss({
    title: 'SkaldByDash',
    description: 'Technical writing on distributed systems, Rust, and the tools we build.',
    site: context.site,
    // Newest first, matching every listing page on the site.
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/writing/${post.id}/`,
      categories: post.data.tags,
    })),
    customData: '<language>en-us</language>',
  });
}
