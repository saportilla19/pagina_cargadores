import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Update this to your production domain before deploying.
export const SITE = 'https://www.voltnest.com';

export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  // Bilingual: English at "/" (default), Spanish at "/es/".
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en-US', es: 'es-ES' },
      },
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
