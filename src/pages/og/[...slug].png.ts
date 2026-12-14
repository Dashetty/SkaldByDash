import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOgImage } from '../../lib/og';
import { getPosts, type Post } from '../../lib/posts';

type Props = { post: Post };
type Params = { slug: string };

/**
 * One card per published post. `getPosts()` already drops drafts in production
 * builds, so a draft can never get a public card either.
 */
export const getStaticPaths = (async () => {
  const posts = await getPosts();

  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<Props, Params> = async ({ props }) => {
  const png = await renderOgImage(props.post);

  return new Response(png, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
