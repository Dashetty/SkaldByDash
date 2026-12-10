import type { APIRoute } from 'astro';

// Generated rather than kept in public/ so the sitemap URL can never drift
// away from the configured `site`.
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('sitemap-index.xml', site ?? 'https://skalddash.dev');

  const body = `User-agent: *
Allow: /

Sitemap: ${sitemap.href}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
