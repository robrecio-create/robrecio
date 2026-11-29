import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.robrecio.com',
  // Every page stays static/prerendered. The Vercel adapter is here only so the
  // lead-capture endpoint at src/pages/api/lead.ts (which sets `prerender = false`)
  // can run as a serverless function. Nothing else about the build changes.
  output: 'static',
  adapter: vercel(),
  integrations: [
    sitemap({
      // Match the canonical tags (no trailing slash), so Google sees one URL per page.
      serialize(item) {
        const u = new URL(item.url);
        if (u.pathname !== '/' && u.pathname.endsWith('/')) u.pathname = u.pathname.slice(0, -1);
        item.url = u.href;
        return item;
      },
    }),
  ],
});
