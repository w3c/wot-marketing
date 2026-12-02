'use client';

import { Dropdown, ListItemDecorator, Menu, MenuButton, MenuItem } from '@mui/joy';
import { Check, ChevronDown, Languages } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Locale, LOCALE_COOKIE, LOCALE_NAMES, LOCALES, localizePath, stripLocale } from '@/lib/i18n/config';
import { useDictionary, useLocale } from '@/lib/i18n/I18nProvider';

// Remembered by proxy.ts for URLs without a locale prefix
function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageSwitcher() {
  const dict = useDictionary();
  const lang = useLocale();
  const path = stripLocale(usePathname());

  return (
    <Dropdown>
      <MenuButton
        aria-label={dict.languageSwitcher.label}
        title={dict.languageSwitcher.label}
        variant="plain"
        color="neutral"
        size="sm"
        startDecorator={<Languages size={18} />}
        endDecorator={<ChevronDown size={14} />}
        sx={{ px: 1, fontWeight: 600 }}
      >
        {lang.toUpperCase()}
      </MenuButton>
      <Menu placement="bottom-end" size="sm" sx={{ minWidth: 150 }}>
        {LOCALES.map((locale) => (
          <MenuItem
            key={locale}
            component={Link}
            href={localizePath(locale, path)}
            hrefLang={locale}
            lang={locale}
            selected={locale === lang}
            color={locale === lang ? 'primary' : 'neutral'}
            onClick={() => rememberLocale(locale)}
          >
            <ListItemDecorator>{locale === lang && <Check size={16} />}</ListItemDecorator>
            {LOCALE_NAMES[locale]}
          </MenuItem>
        ))}
      </Menu>
    </Dropdown>
  );
}
