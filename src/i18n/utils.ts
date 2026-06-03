import { ui, defaultLang, type Lang } from './ui';

/** Detect the active language from a URL pathname (/es/... => 'es'). */
export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.split('/');
  if (seg === 'es') return 'es';
  return defaultLang;
}

/** Returns a translator function t('key') for the given language, with EN fallback. */
export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)['en']): string {
    return (ui[lang] as Record<string, string>)[key] ?? (ui.en as Record<string, string>)[key] ?? String(key);
  };
}

/** Prefix an internal path with the locale (/about => /es/about for ES; unchanged for EN). */
export function localizePath(path: string, lang: Lang): string {
  if (lang === defaultLang) return path;
  if (path === '/') return '/es';
  return `/es${path.startsWith('/') ? path : `/${path}`}`;
}

/** Strip a locale prefix from a path (/es/about => /about). */
export function stripLocale(path: string): string {
  if (path === '/es' || path === '/es/') return '/';
  return path.replace(/^\/es(?=\/)/, '') || '/';
}

/** Given the current path, return the equivalent path in the target language (for the switcher). */
export function alternatePath(currentPath: string, targetLang: Lang): string {
  const base = stripLocale(currentPath);
  return localizePath(base, targetLang);
}

export const locales: Lang[] = ['en', 'es'];
