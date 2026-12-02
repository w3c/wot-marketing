'use client';

import { createContext, PropsWithChildren, useContext } from 'react';
import type { Locale } from './config';
import type { Dictionary } from './dictionaries';

const I18nContext = createContext<{ lang: Locale; dict: Dictionary } | null>(null);

/** Makes the dictionary loaded on the server available to client components */
export function I18nProvider({ lang, dict, children }: PropsWithChildren<{ lang: Locale; dict: Dictionary }>) {
  return <I18nContext.Provider value={{ lang, dict }}>{children}</I18nContext.Provider>;
}

function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useDictionary and useLocale must be used inside I18nProvider');
  }
  return context;
}

export const useDictionary = () => useI18n().dict;
export const useLocale = () => useI18n().lang;
