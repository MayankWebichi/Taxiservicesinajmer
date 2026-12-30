import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Read curated indexed route slugs + static pages so sitemap contains ONLY high-quality indexable URLs
const policySource = fs.readFileSync(path.resolve(__dirname, './src/data/seoIndexPolicy.ts'), 'utf8');
const indexedRouteSlugs = new Set(
  Array.from(policySource.matchAll(/"([a-z0-9-]+)"\s*,?/g))
    .map((m) => m[1])
    .filter((s) => s !== 'pushkar-to-ajmer-railway-station-drop-taxi')
);

const staticRouteSlugs = new Set(
  fs.readdirSync(path.resolve(__dirname, './src/pages'))
    .filter((f) => f.endsWith('.astro') && f !== '[route].astro' && f !== '404.astro' && f !== 'index.astro')
    .map((f) => f.replace(/\.astro$/, ''))
);

// https://astro.build/config
export default defineConfig({
  site: 'https://www.taxiservicesinajmer.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        if (pathname === '/' || pathname.startsWith('/blog/')) return true;
        if (pathname === '/404/' || pathname === '/404.html') return false;
        const slug = pathname.replace(/^\/|\/$/g, '');
        if (staticRouteSlugs.has(slug)) return true;
        return indexedRouteSlugs.has(slug);
      },
      changefreq: 'weekly',
      priority: 0.7,
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        if (pathname === '/') return { ...item, priority: 1.0, changefreq: 'daily' };
        if (
          pathname.startsWith('/ajmer-to-jaipur-taxi/') ||
          pathname.startsWith('/ajmer-to-pushkar-taxi/') ||
          pathname.startsWith('/ajmer-to-sarwar-sharif-taxi/') ||
          pathname.startsWith('/ajmer-railway-station-taxi/') ||
          pathname.startsWith('/pushkar-to-dumping-yard-taxi/') ||
          pathname.startsWith('/dargah-taxi-ajmer/') ||
          pathname.startsWith('/jaipur-sightseeing-taxi/') ||
          pathname.startsWith('/jaipur-airport-taxi/') ||
          pathname.startsWith('/jaipur-tour-packages/')
        ) {
          return { ...item, priority: 0.9, changefreq: 'weekly' };
        }
        if (pathname.startsWith('/blog/')) return { ...item, priority: 0.8, changefreq: 'weekly' };
        return item;
      }
    })
  ],
  compressHTML: true,
  vite: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  },
});
