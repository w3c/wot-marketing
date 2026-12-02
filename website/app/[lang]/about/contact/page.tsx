'use client';
import { LinkCard } from '@/app/_components/LinkCard';
import { PageLayout } from '@/app/_components/PageLayout';
import { CONTACTS } from '@/lib/contacts';
import { Box } from '@mui/joy';
import { MastodonFeed } from '@/app/_components/home-page-sections/MastodonFeed';
import { PageSection } from '@/app/_components/PageSection';
import { useDictionary } from '@/lib/i18n/I18nProvider';

export default function Contact() {
  const t = useDictionary().contact;
  return (
    <PageLayout title={t.title} subtitle={t.subtitle}>
      <PageSection title={t.linksTitle}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              md: '1fr 1fr',
            },
            gap: 2,
            alignContent: 'start',
          }}
        >
          {CONTACTS.map((contact, index) => (
            <LinkCard
              key={index}
              label={t.items[contact.title]?.title ?? contact.title}
              description={t.items[contact.title]?.description ?? contact.description}
              icon={contact.icon}
              external_url={contact.href}
            />
          ))}
        </Box>
      </PageSection>

      <MastodonFeed />
    </PageLayout>
  );
}
