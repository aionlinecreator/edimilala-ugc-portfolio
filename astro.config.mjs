import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output keeps the site portable across free static hosting providers.
export default defineConfig({
  site: 'https://edimilala-ugc.pages.dev',
  output: 'static',
  integrations: [sitemap()],
});
