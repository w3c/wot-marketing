import { notFound } from 'next/navigation';
import { hasLocale, type Locale } from './config';
import type { Dictionary } from './dictionaries/en';

export type { Dictionary };

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import('./dictionaries/en').then((module) => module.default),
  de: () => import('./dictionaries/de').then((module) => module.default),
  zh: () => import('./dictionaries/zh').then((module) => module.default),
  ru: () => import('./dictionaries/ru').then((module) => module.default),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();

/** For server pages and layouts: validates the [lang] route parameter and loads its dictionary */
export async function getI18n(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { lang, dict: await getDictionary(lang) };
}
