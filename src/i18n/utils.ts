import { defaultLang, type Lang } from './ui';
import { ui } from './ui';

// Base path the site is served from ('' for root, '/pagina_cargadores' for GitHub Pages).
const RAW_BASE = import.meta.env.BASE_URL || '/';
export const BASE = RAW_BASE === '/' ? '' : RAW_BASE.replace(/\/$/, '');

/** Remove the base prefix from a pathname, if present. Idempotent. */
export function stripBase(pathname: string): string {
  if (BASE && (pathname === BASE || pathname.startsWith(BASE + '/'))) {
    return pathname.slice(BASE.length) || '/';
  }
  return pathname;
}

/** Add the base prefix to a root-absolute path. Idempotent. */
export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  if (BASE && (path === BASE || path.startsWith(BASE + '/'))) return path;
  return BASE + path;
}

/** Detect the active language from a URL pathname (base-safe: /es/... or /base/es/...). */
export function getLangFromUrl(url: URL): Lang {
  const [, seg] = stripBase(url.pathname).split('/');
  if (seg === 'es') return 'es';
  return defaultLang;
}

/** Translator t('key') for the given language, with EN fallback. */
export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)['en']): string {
    return (ui[lang] as Record<string, string>)[key] ?? (ui.en as Record<string, string>)[key] ?? String(key);
  };
}

/** Build an internal href for a clean (base-free, locale-free) path in the given language. */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const localized = lang === defaultLang ? clean : clean === '/' ? '/es' : `/es${clean}`;
  return withBase(localized);
}

/** Strip a locale prefix from a (base-free) path (/es/about => /about). */
export function stripLocale(path: string): string {
  if (path === '/es' || path === '/es/') return '/';
  return path.replace(/^\/es(?=\/)/, '') || '/';
}

/** Given the current request path, return the equivalent href in the target language. */
export function alternatePath(currentPath: string, targetLang: Lang): string {
  const clean = stripLocale(stripBase(currentPath));
  return localizePath(clean, targetLang);
}

/** Language-neutral, base-free path for the current request (used for canonical/hreflang). */
export function neutralPath(currentPath: string): string {
  return stripLocale(stripBase(currentPath));
}

export const locales: Lang[] = ['en', 'es'];

/** Unbased path to an article's generated cover/OG image. */
export function ogImagePath(slug: string, lang: Lang): string {
  return `/og/${slug}-${lang}.png`;
}

/** From a (possibly based + localized) internal href, derive the based <img> src for its cover. */
export function coverSrcFromHref(href: string): string {
  const p = stripBase(href).replace(/\/$/, '');
  const lang: Lang = p.startsWith('/es/') || p === '/es' ? 'es' : 'en';
  const slug = p.split('/').filter(Boolean).pop() || 'default';
  return withBase(ogImagePath(slug, lang));
}
