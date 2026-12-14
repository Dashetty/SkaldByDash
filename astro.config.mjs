import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

// Canonical URLs, Open Graph images, the sitemap and the RSS feed all need an
// absolute origin. Set SITE_URL to override if a custom domain is added later.
const DEFAULT_SITE = 'https://skaldbydash.pages.dev';
const site = process.env.SITE_URL ?? DEFAULT_SITE;

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap(), react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
