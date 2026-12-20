// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  site: 'https://dialogh.in',
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap({ filter: (page) => !/\/(thanks|404)\/?$/.test(page) })],
  // Pages are static; only /api/pilot (the pilot form) runs as a Vercel
  // function. Images are resized at build time into /_astro.
  adapter: vercel()
});