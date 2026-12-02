'use client';
import { useMemo, useSyncExternalStore } from 'react';
import { AccordionGroup, Box, Stack, Typography } from '@mui/joy';
import { PageSection } from '../PageSection';
import { LinkButton } from '../LinkButton';
import { Testimonial, TESTIMONIALS } from '@/lib/useCases';
import { TestimonialItem } from '../TestimonialItem';
import { useDictionary } from '@/lib/i18n/I18nProvider';

export function UseCases() {
  const t = useDictionary().home.useCases;
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const testimonials = useMemo(() => (isClient ? shuffleArray(TESTIMONIALS) : []), [isClient]);

  return (
    <Stack direction={{ sm: 'column', md: 'row' }} gap={{ xs: 2, md: 10 }}>
      <PageSection
        title={t.title}
        sx={{
          width: {
            xs: '100%',
            md: '40%',
          },
        }}
      >
        <Stack gap={1}>
          <Typography>{t.intro}</Typography>
          <Typography>{t.testimonialsIntro}</Typography>
          <LinkButton
            path="/use-cases"
            sx={{
              mt: {
                xs: 2,
                md: 4,
              },
            }}
          >
            {t.cta}
          </LinkButton>
        </Stack>
      </PageSection>
      <Box
        sx={{
          width: {
            xs: '100%',
            md: '60%',
          },
          mt: { xs: 1, md: -2 },
          maxHeight: '600px',
          position: 'relative',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 32,
            background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.96), rgba(255, 255, 255, 0))',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 32,
            background: 'linear-gradient(to top, rgba(255, 255, 255, 0.96), rgba(255, 255, 255, 0))',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />
        <Stack
          sx={{
            maxHeight: '500px',
            overflowY: 'auto',
            pr: 1,
          }}
        >
          <Typography level="title-lg" my={2}>
            {t.testimonials}
          </Typography>
          <AccordionGroup>
            {testimonials.map((testimonial) => (
              <TestimonialItem key={testimonial.id} testimonial={testimonial} isAlwaysOpen />
            ))}
          </AccordionGroup>
        </Stack>
      </Box>
    </Stack>
  );
}

function shuffleArray(arr: Testimonial[]): Testimonial[] {
  const array = [...arr];

  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [array[i], array[j]] = [array[j], array[i]];
  }

  return array;
}
