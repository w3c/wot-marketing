'use client';
import { useMemo, useState, useSyncExternalStore } from 'react';
import { keyframes } from '@emotion/react';
import { Box, Button, Card, DialogContent, DialogTitle, Modal, ModalClose, ModalDialog, Typography } from '@mui/joy';
import { PageSection } from '../PageSection';
import { Testimonial, TESTIMONIALS } from '@/lib/useCases';
import { TestimonialContent } from '../TestimonialItem';

const scroll = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

const SECONDS_PER_TESTIMONIAL = 10;
const CARD_HEIGHT = 280;

export function Testimonials() {
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const testimonials = useMemo(() => (isClient ? shuffleArray(TESTIMONIALS) : []), [isClient]);
  const [selected, setSelected] = useState<Testimonial | null>(null);

  return (
    <PageSection title="Testimonials">
      <Typography mb={2}>
        Read testimonials from industry leaders and W3C members to see how they are adopting the Web of Things standard
        to drive interoperability and innovation.
      </Typography>
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          // :focus-visible so focus restored to the button after closing the modal by mouse doesn't keep it paused
          '&:hover .testimonials-track, &:has(:focus-visible) .testimonials-track': {
            animationPlayState: 'paused',
          },
          '&::before, &::after': {
            content: '""',
            position: 'absolute',
            top: 0,
            bottom: 0,
            width: 32,
            pointerEvents: 'none',
            zIndex: 2,
          },
          '&::before': {
            left: 0,
            background: 'linear-gradient(to right, rgba(255, 255, 255, 0.96), rgba(255, 255, 255, 0))',
          },
          '&::after': {
            right: 0,
            background: 'linear-gradient(to left, rgba(255, 255, 255, 0.96), rgba(255, 255, 255, 0))',
          },
        }}
      >
        <Box
          className="testimonials-track"
          sx={{
            display: 'flex',
            width: 'max-content',
            animation: `${scroll} ${testimonials.length * SECONDS_PER_TESTIMONIAL}s linear infinite`,
            animationPlayState: selected ? 'paused' : 'running',
            '@media (prefers-reduced-motion: reduce)': {
              animation: 'none',
            },
          }}
        >
          {/* Rendered twice so the -50% translation loops seamlessly */}
          {[...testimonials, ...testimonials].map((testimonial, idx) => {
            const isDuplicate = idx >= testimonials.length;
            return (
              <Box
                key={`${testimonial.id}-${idx}`}
                aria-hidden={isDuplicate}
                inert={isDuplicate}
                sx={{ width: { xs: 300, md: 420 }, flexShrink: 0, pr: 2 }}
              >
                <Card variant="outlined" sx={{ height: CARD_HEIGHT, gap: 1 }}>
                  <Typography level="title-sm" sx={{ fontWeight: 600 }}>
                    {testimonial.name}
                  </Typography>
                  <Box
                    sx={{
                      flex: 1,
                      minHeight: 0,
                      overflow: 'hidden',
                      maskImage: 'linear-gradient(to bottom, black 70%, transparent)',
                    }}
                  >
                    <TestimonialContent testimonial={testimonial} />
                  </Box>
                  <Button
                    size="sm"
                    variant="plain"
                    sx={{ alignSelf: 'flex-start' }}
                    onClick={() => setSelected(testimonial)}
                  >
                    Read full testimonial
                  </Button>
                </Card>
              </Box>
            );
          })}
        </Box>
      </Box>
      <Modal open={selected !== null} onClose={() => setSelected(null)}>
        <ModalDialog sx={{ maxWidth: 680, width: '100%', p: { xs: 3, md: 5 }, gap: 3 }}>
          <ModalClose sx={{ top: 16, right: 16 }} />
          <DialogTitle level="h4" sx={{ pr: 4 }}>
            {selected?.name}
          </DialogTitle>
          <DialogContent>{selected && <TestimonialContent testimonial={selected} size="lg" />}</DialogContent>
        </ModalDialog>
      </Modal>
    </PageSection>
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
