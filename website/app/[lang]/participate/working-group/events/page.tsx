import { PageLayout } from '@/app/_components/PageLayout';
import { StyledTable } from '@/app/_components/StyledTable';
import { EVENTS } from '@/lib/events';
import { Link, Chip, Box } from '@mui/joy';
import { localizeDate } from '@/lib/i18n/dates';
import { getI18n } from '@/lib/i18n/dictionaries';

export default async function EventsPage({ params }: PageProps<'/[lang]/participate/working-group/events'>) {
  const { lang, dict } = await getI18n(params);
  const t = dict.events;
  const currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  return (
    <PageLayout
      title={t.title}
      subtitle={t.subtitle}
      breadcrumbs={{
        startingPath: '/participate/working-group',
      }}
    >
      <StyledTable
        header={[t.table.event, t.table.date]}
        rows={EVENTS.map((event) => {
          const eventDate = new Date(event.date);
          const isUpcoming = eventDate >= currentDate;

          return {
            style: { opacity: isUpcoming ? 1 : 0.6 },
            cells: [
              <Box key={event.name} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Link href={event.url}>{event.name}</Link>
                {event.isCancelled && (
                  <Chip color="danger" size="sm" variant="soft">
                    {t.cancelled}
                  </Chip>
                )}
              </Box>,
              localizeDate(event.date_display || event.date, lang),
            ],
          };
        })}
      />
    </PageLayout>
  );
}
