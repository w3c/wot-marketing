import { PageSection } from '@/app/_components/PageSection';
import { PageLayout } from '@/app/_components/PageLayout';
import { Box, Card, Divider, Link, Stack, Table, Typography } from '@mui/joy';
import { LinkButton } from '@/app/_components/LinkButton';
import { DELIVERABLES } from '@/lib/deliverables';
import { StyledTable } from '@/app/_components/StyledTable';
import { localizeDate } from '@/lib/i18n/dates';
import { getI18n } from '@/lib/i18n/dictionaries';

export default async function DocumentationPage({ params }: PageProps<'/[lang]/developers/documentation'>) {
  const { lang, dict } = await getI18n(params);
  const t = dict.documentation;
  return (
    <PageLayout title={t.title} subtitle={t.subtitle}>
      <PageSection title={t.foundationsTitle}>
        <Stack gap={3}>
          <Typography>{t.foundationsText}</Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1', md: 'repeat(3, 1fr)' },
              columnGap: 3,
              rowGap: 4,
            }}
          >
            <TutorialCard {...t.tutorials.whatIsWot} href="https://w3c.github.io/wot-cg/tutorials/whatiswot/" />
            <TutorialCard
              {...t.tutorials.tdExplainer}
              href="https://github.com/w3c/wot-thing-description/blob/main/explainer/Explainer11.md"
            />
            <TutorialCard
              {...t.tutorials.discoveryExplainer}
              href="https://github.com/w3c/wot-discovery/blob/main/explainer/Explainer.md"
            />
          </Box>
        </Stack>
      </PageSection>
      <PageSection title={t.deliverablesTitle}>
        <Stack gap={3}>
          <Typography>{t.deliverablesText}</Typography>

          <Stack gap={1}>
            <Typography level="title-lg">{t.normative}</Typography>
            <StyledTable
              header={[
                { label: t.table.deliverable },
                { label: t.table.status, sx: { width: '200px' } },
                { label: t.table.lastPublication, sx: { width: '150px' } },
              ]}
              rows={DELIVERABLES.normative_deliverables.map((deliverable) => ({
                cells: [
                  <Link key={deliverable.url} href={deliverable.url}>
                    {deliverable.deliverable}
                  </Link>,
                  deliverable.status && (t.statuses[deliverable.status] ?? deliverable.status),
                  localizeDate(deliverable.last_publication, lang),
                ],
              }))}
            />
          </Stack>
          <Stack gap={1}>
            <Typography level="title-lg">{t.informative}</Typography>
            <StyledTable
              header={[{ label: t.table.deliverable }, { label: t.table.lastPublication, sx: { width: '150px' } }]}
              rows={DELIVERABLES.informative_deliverables.map((deliverable) => ({
                cells: [
                  <Link key={deliverable.url} href={deliverable.url}>
                    {deliverable.deliverable}
                  </Link>,
                  localizeDate(deliverable.last_publication, lang),
                ],
              }))}
            />
          </Stack>
        </Stack>
      </PageSection>
    </PageLayout>
  );
}

function TutorialCard({
  title,
  description,
  cta,
  href,
}: {
  title: string;
  description: string;
  cta: string;
  href: string;
}) {
  return (
    <Card sx={{ p: 0 }}>
      <Stack>
        <Card variant="soft" sx={{ borderBottomRightRadius: 0, borderBottomLeftRadius: 0, p: 2 }}>
          <Typography level="title-lg">{title}</Typography>
        </Card>
        <Divider />
      </Stack>
      <Stack justifyContent="space-between" sx={{ p: 2, pt: 0, height: '100%', gap: 3 }}>
        <Typography>{description}</Typography>
        <LinkButton variant="solid" color="primary" external_url={href}>
          {cta}
        </LinkButton>
      </Stack>
    </Card>
  );
}
