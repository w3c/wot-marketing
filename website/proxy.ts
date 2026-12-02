import { NextResponse, type NextRequest } from 'next/server';
import { DEFAULT_LOCALE, hasLocale, LOCALE_COOKIE, LOCALES, type Locale } from './lib/i18n/config';

/** Picks the language chosen in the switcher, else the best match of the browser languages */
function getLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  if (cookieLocale && hasLocale(cookieLocale)) return cookieLocale;

  // e.g. "de-CH,de;q=0.9,en;q=0.8"
  const preferred = (request.headers.get('accept-language') ?? '')
    .split(',')
    .map((entry) => {
      const [tag, quality] = entry.trim().split(';q=');
      return { language: tag.split('-')[0].toLowerCase(), quality: quality ? Number(quality) || 0 : 1 };
    })
    .sort((a, b) => b.quality - a.quality)
    .map((entry) => entry.language);

  return preferred.find(hasLocale) ?? DEFAULT_LOCALE;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const pathnameHasLocale = LOCALES.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`));
  if (pathnameHasLocale) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${getLocale(request)}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next.js internals and files such as favicon.ico. The root is listed as the pattern misses it with a basePath
  matcher: ['/', '/((?!_next|.*\\..*).*)'],
};
