'use client';
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { Box, Button, Card, DialogContent, DialogTitle, Modal, ModalClose, ModalDialog, Typography } from '@mui/joy';
import { PageSection } from '../PageSection';
import { Testimonial, TESTIMONIALS } from '@/lib/useCases';
import { TestimonialContent } from '../TestimonialItem';

const SECONDS_PER_TESTIMONIAL = 10;
const CARD_HEIGHT = 280;
const DRAG_THRESHOLD = 5;
const SLIDER_HEIGHT = 16;
const THUMB_WIDTH = 44;
const THUMB_HEIGHT = 10;

type DragState = { pointerId: number; startX: number; startOffset: number; moved: boolean };

export function Testimonials() {
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const testimonials = useMemo(() => (isClient ? shuffleArray(TESTIMONIALS) : []), [isClient]);
  const [selected, setSelected] = useState<Testimonial | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const hoverRef = useRef(false);
  const dragRef = useRef<DragState | null>(null);
  const suppressClickRef = useRef(false);
  const scrubbingRef = useRef(false);

  // Width of one copy of the testimonials; the track renders them twice to loop seamlessly
  const getLoopWidth = () => (trackRef.current?.scrollWidth ?? 0) / 2;

  const setOffset = useCallback((value: number) => {
    const loopWidth = (trackRef.current?.scrollWidth ?? 0) / 2;
    if (!loopWidth || !trackRef.current) return;
    const offset = ((value % loopWidth) + loopWidth) % loopWidth;
    offsetRef.current = offset;
    trackRef.current.style.transform = `translateX(${-offset}px)`;
    const percent = (offset / loopWidth) * 100;
    if (thumbsRef.current) thumbsRef.current.style.transform = `translateX(${percent}%)`;
    sliderRef.current?.setAttribute('aria-valuenow', String(Math.round(percent)));
  }, []);

  useEffect(() => {
    if (!testimonials.length) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let last = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      // :focus-visible so focus restored to the button after closing the modal by mouse doesn't keep it paused
      const paused =
        selected !== null ||
        hoverRef.current ||
        dragRef.current?.moved ||
        scrubbingRef.current ||
        reduceMotion.matches ||
        containerRef.current?.querySelector(':focus-visible');
      if (!paused) {
        const speed = getLoopWidth() / (testimonials.length * SECONDS_PER_TESTIMONIAL);
        setOffset(offsetRef.current + speed * dt);
      }
      frame = requestAnimationFrame(tick);
    };

    setOffset(offsetRef.current);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [testimonials.length, selected, setOffset]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      setOffset(offsetRef.current + e.deltaX);
    };
    // Registered natively because React's wheel listener is passive and can't preventDefault
    viewport.addEventListener('wheel', onWheel, { passive: false });
    return () => viewport.removeEventListener('wheel', onWheel);
  }, [setOffset]);

  const onTrackPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    suppressClickRef.current = false;
    dragRef.current = { pointerId: e.pointerId, startX: e.clientX, startOffset: offsetRef.current, moved: false };
  };

  const onTrackPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    if (!drag.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      drag.moved = true;
      // Captured only after the threshold so plain clicks still reach the card buttons
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setOffset(drag.startOffset - dx);
  };

  const onTrackPointerEnd = () => {
    suppressClickRef.current = dragRef.current?.moved ?? false;
    dragRef.current = null;
  };

  const scrubTo = (clientX: number) => {
    const slider = sliderRef.current;
    if (!slider) return;
    const rect = slider.getBoundingClientRect();
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 0.9999);
    setOffset(ratio * getLoopWidth());
  };

  const onSliderKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = testimonials.length ? getLoopWidth() / testimonials.length : 0;
    const actions: Record<string, () => void> = {
      ArrowRight: () => setOffset(offsetRef.current + step),
      ArrowUp: () => setOffset(offsetRef.current + step),
      ArrowLeft: () => setOffset(offsetRef.current - step),
      ArrowDown: () => setOffset(offsetRef.current - step),
      Home: () => setOffset(0),
      End: () => setOffset(getLoopWidth() - step),
    };
    const action = actions[e.key];
    if (!action) return;
    e.preventDefault();
    action();
  };

  return (
    <PageSection title="Testimonials">
      <Typography mb={2}>
        Read testimonials from industry leaders and W3C members to see how they are adopting the Web of Things standard
        to drive interoperability and innovation.
      </Typography>
      <Box
        ref={containerRef}
        onPointerEnter={() => (hoverRef.current = true)}
        onPointerLeave={() => (hoverRef.current = false)}
      >
        <Box
          ref={viewportRef}
          onPointerDown={onTrackPointerDown}
          onPointerMove={onTrackPointerMove}
          onPointerUp={onTrackPointerEnd}
          onPointerCancel={onTrackPointerEnd}
          onClickCapture={(e) => {
            if (!suppressClickRef.current) return;
            suppressClickRef.current = false;
            e.preventDefault();
            e.stopPropagation();
          }}
          onDragStart={(e) => e.preventDefault()}
          sx={{
            position: 'relative',
            overflow: 'hidden',
            cursor: 'grab',
            touchAction: 'pan-y',
            userSelect: 'none',
            '&:active': { cursor: 'grabbing' },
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
          <Box ref={trackRef} sx={{ display: 'flex', width: 'max-content', willChange: 'transform' }}>
            {/* Rendered twice so the translation loops seamlessly */}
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
        <Box
          ref={sliderRef}
          role="slider"
          tabIndex={0}
          aria-label="Testimonials scroll position"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            scrubbingRef.current = true;
            scrubTo(e.clientX);
          }}
          onPointerMove={(e) => scrubbingRef.current && scrubTo(e.clientX)}
          onPointerUp={() => (scrubbingRef.current = false)}
          onPointerCancel={() => (scrubbingRef.current = false)}
          onKeyDown={onSliderKeyDown}
          sx={{
            position: 'relative',
            height: SLIDER_HEIGHT,
            width: { xs: '100%', md: '50%' },
            mx: 'auto',
            mt: 2,
            cursor: 'grab',
            touchAction: 'none',
            overflow: 'hidden',
            borderRadius: SLIDER_HEIGHT / 2,
            bgcolor: 'neutral.softBg',
            '&:focus-visible': { outline: '2px solid', outlineColor: 'focusVisible', outlineOffset: 2 },
            '&:active': { cursor: 'grabbing' },
          }}
        >
          <Box ref={thumbsRef} sx={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {/* Copies one bar-width to each side so the thumb wraps across the edges */}
            {['-100%', '0%', '100%'].map((shift) => (
              <Box
                key={shift}
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: `calc(${shift} - ${THUMB_WIDTH / 2}px)`,
                  width: THUMB_WIDTH,
                  height: THUMB_HEIGHT,
                  borderRadius: `${SLIDER_HEIGHT / 2 - (SLIDER_HEIGHT - THUMB_HEIGHT) / 2}px`,
                  transform: 'translateY(-50%)',
                  bgcolor: 'primary.solidBg',
                  boxShadow: 'sm',
                }}
              />
            ))}
          </Box>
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
