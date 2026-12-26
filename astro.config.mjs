// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// On your own machine the forms read .env; Vercel sets these itself.
try {
  process.loadEnvFile('.env');
} catch {}

// https://astro.build/config
export default defineConfig({
  site: 'https://dialogh.in',
  devToolbar: { enabled: false },
  // Astro's default ('jsx') drops the space before a link that starts a line.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()]
  },

  // Addresses from the old community site, which people still have.
  redirects: {
    '/community-guidelines': '/community/guidelines',
    '/events/ai-hour-2': '/community/events/ai-hour-2'
  },

  integrations: [sitemap({ filter: (page) => !/\/(thanks|404|blog|preview|archive\/landing)\/?$/.test(page) })],
  // Pages are static; only the forms in /api run as Vercel
  // functions. Images are resized at build time into /_astro.
  adapter: vercel()
});