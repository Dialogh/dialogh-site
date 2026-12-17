// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import netlify from '@astrojs/netlify';

// https://astro.build/config
export default defineConfig({
  site: 'https://dialogh.in',
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap({ filter: (page) => !/\/(thanks|404)\/?$/.test(page) })],
  // Edge-function emulation needs a local Deno server and crashes `astro dev`;
  // the site uses no edge functions.
  adapter: netlify({ devFeatures: { environmentVariables: false, images: true, edgeFunctions: false } })
});