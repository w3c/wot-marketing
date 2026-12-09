import { Stack, Typography, Box } from '@mui/joy';
import { PropsWithChildren, ReactNode } from 'react';
import { NavBreadcrumbs } from './NavBreadcrumbs';
import { Route } from 'next';

export function PageLayout({
  title,
  action,
  banner,
  subtitle,
  breadcrumbs,
  children,
}: PropsWithChildren<{
  title: string;
  subtitle: ReactNode;
  action?: ReactNode;
  banner?: ReactNode;
  breadcrumbs?: { startingPath: Route };
}>) {
  return (
    <Stack alignItems="center" p={{ xs: 2, md: 4 }}>
      <Stack sx={{ gap: 1, maxWidth: '1200px', width: '100%', mt: breadcrumbs ? -3 : 0 }}>
        <Stack gap={1.5}>
          {breadcrumbs && <NavBreadcrumbs startingPath={breadcrumbs.startingPath} currentPageTitle={title} />}
          {/* Action sits right of the title on wide screens and below the subtitle on narrow ones */}
          <Box
            sx={{
              display: 'grid',
              alignItems: 'center',
              columnGap: 2,
              rowGap: 0.5,
              gridTemplateColumns: { xs: '1fr', sm: '1fr auto' },
              gridTemplateAreas: {
                xs: '"title" "subtitle" "action"',
                sm: '"title action" "subtitle subtitle"',
              },
            }}
          >
            <Typography level="h1" sx={{ gridArea: 'title' }}>
              {title}
            </Typography>
            <Typography level="title-md" sx={{ gridArea: 'subtitle' }}>
              {subtitle}
            </Typography>
            {action && (
              <Box sx={{ gridArea: 'action', justifySelf: { xs: 'start', sm: 'end' }, mt: { xs: 1, sm: 0 } }}>
                {action}
              </Box>
            )}
          </Box>
          {banner && <Box mt={1}>{banner}</Box>}
        </Stack>
        <Stack gap={12} mt={4}>
          {children}
        </Stack>
      </Stack>
    </Stack>
  );
}
