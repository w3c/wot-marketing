import { ReactNode } from 'react';
import { Typography, Stack, ButtonProps } from '@mui/joy';
import { LinkButton } from '../LinkButton';

type ActivityCardProps = {
  title: string;
  subtitle: string;
  url: string;
  badge?: ReactNode;
  sx?: ButtonProps['sx'];
};

export function ActivityCard({ title, subtitle, url, badge, sx }: ActivityCardProps) {
  return (
    <LinkButton
      external_url={url}
      sx={{
        textAlign: 'left',
        justifyContent: 'flex-start',
        alignItems: 'stretch',
        height: '100%',
        ...sx,
      }}
    >
      <Stack sx={{ width: '100%', gap: 4, justifyContent: 'space-between', alignItems: 'flex-start', py: 2, px: 1 }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between" gap={3} sx={{ width: '100%' }}>
          <Typography level="title-lg">{title}</Typography>
          {badge}
        </Stack>
        <Typography level="body-sm">{subtitle}</Typography>
      </Stack>
    </LinkButton>
  );
}
