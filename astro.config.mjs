import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://achso-ai.github.io',
  output: 'static',
  trailingSlash: 'always',
  integrations: [mdx(), react(), sitemap({ filter: page => new URL(page).pathname !== '/search/' })],
});
