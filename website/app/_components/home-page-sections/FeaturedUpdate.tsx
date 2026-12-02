import { Box, Card, Link, Stack, Typography } from '@mui/joy';
import { ArrowUpRight } from 'lucide-react';
import type { Dictionary } from '@/lib/i18n/dictionaries';

export function FeaturedUpdate({ dict }: { dict: Dictionary }) {
  const t = dict.home.featured;
  return (
    <Stack component="section" aria-label={t.ariaLabel} direction={{ xs: 'column', md: 'row' }} gap={2}>
      <Box
        component="iframe"
        src="https://www.youtube-nocookie.com/embed/79iBfmc4ats"
        title={t.videoTitle}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        sx={{
          width: { xs: '100%', md: '70%' },
          aspectRatio: '16 / 9',
          border: 0,
          borderRadius: '8px',
          flexShrink: 0,
          alignSelf: 'center',
        }}
      />
      <Card variant="outlined" sx={{ flex: 1, minWidth: 0, p: 2, gap: 1, borderRadius: '8px' }}>
        <Typography level="h2" sx={{ fontSize: '1.25rem' }}>
          {t.title}
        </Typography>
        <Typography>{t.text}</Typography>
        <Link
          href="https://www.w3.org/2026/09/wot-wg-2026.html"
          endDecorator={<ArrowUpRight size={18} />}
          sx={{ alignSelf: 'flex-start', mt: 'auto' }}
        >
          {t.cta}
        </Link>
      </Card>
    </Stack>
  );
}
