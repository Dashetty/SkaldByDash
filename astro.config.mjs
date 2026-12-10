import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

// Canonical URLs, Open Graph images, the sitemap and the RSS feed all need an
// absolute origin. Set SITE_URL once the domain exists; until then the
// placeholder keeps builds working but will make every canonical URL wrong.
const PLACEHOLDER_SITE = 'https://skalddash.dev';
const site = process.env.SITE_URL ?? PLACEHOLDER_SITE;

if (!process.env.SITE_URL) {
  console.warn(
    `[astro.config] SITE_URL is not set, falling back to ${PLACEHOLDER_SITE}.\n` +
      '              Canonical URLs, og:image and the sitemap will point there.',
  );
}

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap(), react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
