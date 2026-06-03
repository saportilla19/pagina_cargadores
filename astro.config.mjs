import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Deployment target switch:
//   DEPLOY_TARGET=gh-pages  -> served from https://saportilla19.github.io/pagina_cargadores/
//   (unset / anything else) -> served from a root domain (Netlify, Cloudflare, Vercel, custom)
const GH_PAGES = process.env.DEPLOY_TARGET === 'gh-pages';

export const SITE = GH_PAGES ? 'https://saportilla19.github.io' : 'https://www.voltnest.com';
export const BASE = GH_PAGES ? '/pagina_cargadores' : '/';
const baseForLinks = BASE === '/' ? '' : BASE;

/**
 * Rehype plugin: prefix root-absolute links/images inside Markdown with the base path,
 * so content links like `/es/blog/...` work when the site is served from a sub-path.
 * No-op when there is no base (root deployment).
 */
function rehypeBaseLinks() {
  return (tree) => {
    if (!baseForLinks) return;
    const walk = (node) => {
      if (node.type === 'element') {
        const attr = node.tagName === 'a' ? 'href' : node.tagName === 'img' ? 'src' : null;
        if (attr && typeof node.properties?.[attr] === 'string') {
          const val = node.properties[attr];
          if (val.startsWith('/') && !val.startsWith('//') && !val.startsWith(baseForLinks + '/')) {
            node.properties[attr] = baseForLinks + val;
          }
        }
      }
      (node.children ?? []).forEach(walk);
    };
    walk(tree);
  };
}

export default defineConfig({
  site: SITE,
  base: BASE,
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
  markdown: {
    rehypePlugins: [rehypeBaseLinks],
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
