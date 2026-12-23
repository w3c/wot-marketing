import { Box, Divider, Stack, Typography } from '@mui/joy';
import { SxProps } from '@mui/joy/styles/types';
import { PropsWithChildren, ReactNode } from 'react';

export function PageSection({
  title,
  action,
  children,
  sx,
  id,
}: PropsWithChildren<{ title: ReactNode; action?: ReactNode; sx?: SxProps; id?: string }>) {
  return (
    <Stack sx={sx}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" gap={1.5}>
        <Typography level="h3" color="primary" id={id}>
          {title}
        </Typography>
        {action && <Box sx={{ display: { xs: 'none', sm: 'block' }, flexShrink: 0 }}>{action}</Box>}
      </Stack>
      <Divider color="primary" sx={{ mt: 1, mb: 2 }} />
      {/* On narrow screens the action moves below the divider so the heading stays attached to its rule */}
      {action && <Box sx={{ display: { xs: 'block', sm: 'none' }, mb: 2 }}>{action}</Box>}

      {children}
    </Stack>
  );
}
