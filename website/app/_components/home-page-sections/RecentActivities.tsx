import { ARTICLES } from '@/lib/articles';
import { formatPartialDate } from '@/lib/dates';
import { EVENTS } from '@/lib/events';
import { Typography, Chip, Box } from '@mui/joy';
import { PageSection } from '../PageSection';
import { LinkButton } from '../LinkButton';
import { ActivityCard } from './ActivityCard';

export function RecentActivities() {
  return (
    <PageSection title="Recent Activities">
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 2,
        }}
      >
        <Typography level="title-lg" sx={{ gridColumn: { md: '1' }, gridRow: { md: '1' } }}>
          Latest Articles
        </Typography>
        {ARTICLES.slice(0, 3).map((article, index) => (
          <ActivityCard
            key={article.title + index}
            url={article.url}
            title={article.title}
            subtitle={`${article.publisher} | ${article.type} | ${formatPartialDate(article.date)}`}
            sx={{ gridColumn: { md: '1' }, gridRow: { md: String(index + 2) } }}
          />
        ))}
        <LinkButton
          path="/about/articles"
          sx={{
            gridColumn: { md: '1' },
            gridRow: { md: '5' },
            fontSize: 'md',
            height: 'min-content',
            minHeight: '0',
          }}
        >
          See All
        </LinkButton>

        <Typography level="title-lg" sx={{ gridColumn: { md: '2' }, gridRow: { md: '1' }, mt: { xs: 4, md: 0 } }}>
          Latest Events
        </Typography>
        {EVENTS.slice(0, 3).map((event, index) => (
          <ActivityCard
            key={event.name + index}
            url={event.url}
            title={event.name}
            subtitle={event.date_display}
            badge={
              new Date(event.date) > new Date() && (
                <Chip color="primary" variant="soft">
                  Upcoming
                </Chip>
              )
            }
            sx={{ gridColumn: { md: '2' }, gridRow: { md: String(index + 2) } }}
          />
        ))}
        <LinkButton
          path="/participate/working-group/events"
          sx={{
            gridColumn: { md: '2' },
            gridRow: { md: '5' },
            fontSize: 'md',
            height: 'min-content',
            minHeight: '0',
          }}
        >
          See All
        </LinkButton>
      </Box>
    </PageSection>
  );
}
