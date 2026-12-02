'use client';

import { LinkCard } from '@/app/_components/LinkCard';
import { PageLayout } from '@/app/_components/PageLayout';
import { PageSection } from '@/app/_components/PageSection';
import { CARD_LINKS, TIMEZONES } from '@/lib/workingGroup';
import { Box, Link, Option, Select, Stack, Typography } from '@mui/joy';
import { Globe, Mail } from 'lucide-react';
import { useState } from 'react';
import { useDictionary } from '@/lib/i18n/I18nProvider';
import { richLinks } from '@/lib/i18n/rich';

export default function WorkingGroupPage() {
  const t = useDictionary().workingGroup;
  const [timezone, setTimezone] = useState('browser');

  return (
    <PageLayout title={t.title} subtitle={richLinks(t.subtitle, ['https://www.w3.org/Consortium/Patent-Policy/'])}>
      <PageSection title={t.resourcesTitle}>
        <Typography sx={{ display: 'flex', alignItems: 'baseline', columnGap: 1, flexWrap: 'wrap' }}>
          <Box component="span" sx={{ whiteSpace: 'nowrap' }}>
            {t.coChairs}
          </Box>{' '}
          <Link href="mailto:sebastian.kaebisch@siemens.com" startDecorator={<Mail size={15} />}>
            Sebastian Käbisch (Siemens AG)
          </Link>{' '}
          {t.and}{' '}
          <Link href="mailto:michaeljohnkoster@gmail.com" startDecorator={<Mail size={15} />}>
            Michael Koster
          </Link>
        </Typography>
        <Typography sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mb: 2, flexWrap: 'wrap' }}>
          <Box component="span" sx={{ whiteSpace: 'nowrap' }}>
            {t.teamContact}
          </Box>
          <Link href="https://www.w3.org/People#dsr" startDecorator={<Globe size={15} />}>
            Dave Raggett
          </Link>
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: {
              sm: '1fr',
              md: '1fr 1fr',
            },
            mb: 4,
          }}
        >
          {CARD_LINKS.map((link) => (
            <LinkCard key={link.label} size="lg" {...link} {...t.cards[link.label]} />
          ))}
        </Box>
      </PageSection>
      <PageSection title={t.meetingsTitle}>
        <Typography mb={2}>{richLinks(t.meetingsText, ['https://www.w3.org/groups/ig/wot/calendar'])}</Typography>
        <Stack gap={2} direction="row" alignItems="baseline" mb={2}>
          <Typography level="title-md">{t.selectTimezone}</Typography>
          <Select
            size="sm"
            defaultValue="browser"
            value={timezone}
            onChange={(_, newValue) => setTimezone(newValue ?? '')}
          >
            {TIMEZONES.map((option) => (
              <Option key={option.value} value={option.value}>
                {option.value === 'browser' ? t.browserTimezone : option.label}
              </Option>
            ))}
          </Select>
        </Stack>

        <iframe
          id="open-web-calendar"
          style={{
            background:
              "url('https://raw.githubusercontent.com/niccokunzmann/open-web-calendar/master/static/img/loaders/circular-loader.gif') center center no-repeat",
          }}
          src={`https://open-web-calendar.hosted.quelltext.eu/calendar.html?url=https://www.w3.org/groups/wg/wot/calendar/export&start_of_week=work&plugin_event_tooltip=false&style-event-status-cancelled=true&style-event-status-confirmed=true&style-event-status-tentative=true${timezone !== 'browser' ? `&timezone=${timezone}` : ''}`}
          sandbox="allow-scripts allow-same-origin allow-popups"
          frameBorder="0"
          height="810px"
          width="100%"
        ></iframe>
      </PageSection>
    </PageLayout>
  );
}
