import { LIAISONS } from '@/lib/liaisons';
import { Box, Stack, Typography } from '@mui/joy';
import { PageSection } from '../PageSection';
import { LinkButton } from '../LinkButton';
import type { Dictionary } from '@/lib/i18n/dictionaries';

export function Liaisons({ dict }: { dict: Dictionary }) {
  return (
    <PageSection title={dict.home.liaisons.title}>
      <Stack gap={4}>
        <Typography>{dict.home.liaisons.text}</Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gridAutoRows: '1fr',
            gap: 2,
          }}
        >
          {LIAISONS.map((liaison, index) => (
            <LinkButton key={liaison.title + index} external_url={liaison.url}>
              {liaison.title}
            </LinkButton>
          ))}
        </Box>
      </Stack>
    </PageSection>
  );
}
