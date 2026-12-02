import { Box, Stack, Typography } from '@mui/joy';
import Image from 'next/image';
import iotProjectsImg from '@/public/iot-projects.png';
import { PageSection } from '../PageSection';
import type { Dictionary } from '@/lib/i18n/dictionaries';

export function WoTInANutshell({ dict }: { dict: Dictionary }) {
  const t = dict.home.nutshell;
  return (
    <PageSection title={t.title}>
      <Stack direction={{ xs: 'column-reverse', md: 'row' }} gap={4}>
        <Stack gap={2} sx={{ width: { xs: '100%', md: '50%' } }}>
          <Typography>{t.problem}</Typography>
          <Typography>{t.solution}</Typography>
        </Stack>
        <Box sx={{ width: { xs: '100%', md: '50%' } }}>
          <Image
            src={iotProjectsImg}
            alt={t.imageAlt}
            style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
          />
        </Box>
      </Stack>
    </PageSection>
  );
}
