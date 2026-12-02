import type { Route } from 'next';

export const LOCALES = ['en', 'de', 'zh', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

/** Language names in their own language, as shown in the language switcher */
export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  de: 'Deutsch',
  zh: '中文',
  ru: 'Русский',
};

/** Remembers the language chosen in the switcher for URLs without a locale prefix */
export const LOCALE_COOKIE = 'NEXT_LOCALE';

export const hasLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);

/** Internal paths without the locale prefix. Keep in sync with the routes in app/[lang] */
export type AppPath =
  | '/'
  | '/use-cases'
  | '/developers/tools'
  | '/developers/documentation'
  | '/videos'
  | '/participate/working-group'
  | '/participate/working-group/task-forces'
  | `/participate/working-group/task-forces/${string}`
  | '/participate/working-group/events'
  | '/participate/community-groups'
  | '/about/contact'
  | '/about/articles'
  | '/about/history';

export function localizePath(lang: Locale, path: string) {
  return (path === '/' ? `/${lang}` : `/${lang}${path}`) as Route;
}

/** Removes the locale prefix from a pathname: /de/videos -> /videos */
export function stripLocale(pathname: string) {
  const [, first, ...rest] = pathname.split('/');
  return hasLocale(first ?? '') ? `/${rest.join('/')}` : pathname;
}
