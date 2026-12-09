import { Testimonial } from '@/lib/useCases';
import { Accordion, AccordionSummary, Typography, AccordionDetails, Stack, Box } from '@mui/joy';

export function TestimonialItem({ testimonial, isAlwaysOpen }: { testimonial: Testimonial; isAlwaysOpen?: boolean }) {
  return (
    <Accordion
      disabled={isAlwaysOpen}
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 'sm',
        overflow: 'hidden',
        mb: 1,
        '&.Mui-expanded': {
          mb: 1,
        },
      }}
      expanded={isAlwaysOpen ? true : undefined}
    >
      <AccordionSummary indicator={isAlwaysOpen ? null : undefined}>
        <Typography level="title-sm" sx={{ fontWeight: 600 }}>
          {testimonial.name}
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Box sx={{ p: 1, pt: 0.5 }}>
          <TestimonialContent testimonial={testimonial} />
        </Box>
      </AccordionDetails>
    </Accordion>
  );
}

export function TestimonialContent({ testimonial, size = 'md' }: { testimonial: Testimonial; size?: 'md' | 'lg' }) {
  const quotes = testimonial.isJoint
    ? (testimonial.quotes ?? [])
    : [{ quote: testimonial.content ?? '', author: testimonial.author ?? '' }];

  return (
    <Stack gap={size === 'lg' ? 4 : 3}>
      {quotes.map((q, idx) => (
        <Quote key={idx} quote={q.quote} author={q.author} size={size} />
      ))}
    </Stack>
  );
}

function Quote({ quote, author, size }: { quote: string; author: string; size: 'md' | 'lg' }) {
  const [name, ...rest] = author.split(',');
  const role = rest.join(',').trim();

  if (size === 'md') {
    return (
      <Box>
        <Typography
          level="body-md"
          sx={{
            fontStyle: 'italic',
            borderLeft: '3px solid',
            borderColor: 'var(--joy-palette-primary-plainColor)',
            pl: 2,
            mb: 1,
          }}
        >
          {quote}
        </Typography>
        {author && (
          <Typography level="body-xs" sx={{ color: 'text.secondary' }}>
            - <strong>{name}</strong>, {role}
          </Typography>
        )}
      </Box>
    );
  }

  return (
    <Stack gap={2}>
      <Typography
        level="body-lg"
        sx={{
          fontStyle: 'italic',
          lineHeight: 1.75,
          color: 'text.primary',
          borderLeft: '3px solid',
          borderColor: 'var(--joy-palette-primary-plainColor)',
          pl: 3,
        }}
      >
        {quote}
      </Typography>
      {author && (
        <Box>
          <Typography level="title-sm">{name}</Typography>
          {role && (
            <Typography level="body-sm" sx={{ color: 'text.tertiary', mt: 0.25 }}>
              {role}
            </Typography>
          )}
        </Box>
      )}
    </Stack>
  );
}
