'use client';
import { Breadcrumbs, Card, Typography } from '@mui/joy';
import { StyledLink } from './StyledLink';
import { usePathname } from 'next/navigation';
import { AppPath, stripLocale } from '@/lib/i18n/config';
import { useDictionary } from '@/lib/i18n/I18nProvider';

export function NavBreadcrumbs({
  startingPath,
  currentPageTitle,
}: {
  startingPath: AppPath;
  currentPageTitle: string;
}) {
  const dict = useDictionary();
  const pathname = stripLocale(usePathname());
  const paths = pathname
    .split('/')
    .filter((path) => path)
    .slice(0, -1);

  const startingPathIndex = startingPath.split('/').filter((path) => path).length - 1;
  const visiblePaths = paths.slice(startingPathIndex);

  return (
    <Card variant="soft" size="sm" sx={{ py: 0.5 }}>
      <Breadcrumbs aria-label="breadcrumb" size="sm">
        {visiblePaths.map((path, index) => {
          const label =
            dict.breadcrumbs[path] ??
            path
              .split('-')
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
              .join(' ');
          const href = '/' + paths.slice(0, startingPathIndex + index + 1).join('/');
          return (
            <StyledLink key={label} path={href as AppPath}>
              {label}
            </StyledLink>
          );
        })}
        <Typography>{currentPageTitle.replace(/[/-]/g, ' ')}</Typography>
      </Breadcrumbs>
    </Card>
  );
}
