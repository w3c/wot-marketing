'use client';

import { Button, ButtonProps } from '@mui/joy';
import NextLink from 'next/link';
import { AppPath, localizePath } from '@/lib/i18n/config';
import { useLocale } from '@/lib/i18n/I18nProvider';

/**
 * At the same time only one of path or external_url can be used.
 * The path has no locale prefix, the current locale is added automatically.
 */
export type LinkButtonProps =
  | {
      path: AppPath | undefined | null;
      external_url?: undefined;
    }
  | {
      external_url: string | undefined | null;
      path?: undefined;
    };

export function LinkButton({ children, path, external_url, sx, ...props }: ButtonProps & LinkButtonProps) {
  const lang = useLocale();
  return (
    <Button
      variant="outlined"
      color="neutral"
      component={NextLink}
      href={path ? localizePath(lang, path) : (external_url ?? '')}
      sx={{
        pointerEvents: path || external_url ? 'auto' : 'none',
        whiteSpace: 'normal',
        textAlign: 'center',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
