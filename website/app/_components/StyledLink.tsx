'use client';

import { Link, LinkProps } from '@mui/joy';
import NextLink from 'next/link';
import { LinkButtonProps } from './LinkButton';
import { localizePath } from '@/lib/i18n/config';
import { useLocale } from '@/lib/i18n/I18nProvider';

export function StyledLink({ path, external_url, children, ...props }: LinkProps & LinkButtonProps) {
  const lang = useLocale();
  if (!path) {
    return (
      <Link {...props} href={external_url ?? ''}>
        {children}
      </Link>
    );
  }
  return (
    <Link {...props} component={NextLink} href={localizePath(lang, path)}>
      {children}
    </Link>
  );
}
