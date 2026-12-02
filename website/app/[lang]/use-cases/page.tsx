'use client';

import { PageLayout } from '@/app/_components/PageLayout';
import { Card, CardContent, Typography, Stack, Box, Alert, AccordionGroup } from '@mui/joy';
import { HardHat } from 'lucide-react';
import { RESOURCES, DOMAINS, TECH_TRENDS, TESTIMONIALS, Domain } from '@/lib/useCases';
import { LinkCard } from '@/app/_components/LinkCard';
import { PageSection } from '@/app/_components/PageSection';
import { TestimonialItem } from '@/app/_components/TestimonialItem';
import { useDictionary } from '@/lib/i18n/I18nProvider';

export default function UseCasesPage() {
  const t = useDictionary().useCases;
  return (
    <PageLayout
      title={t.title}
      subtitle={t.subtitle}
      banner={
        <Alert variant="outlined" color="warning" startDecorator={<HardHat size={24} />}>
          <Box>
            <Typography level="title-sm" color="warning">
              {t.constructionTitle}
            </Typography>
            <Typography level="body-sm" color="warning">
              {t.constructionText}
            </Typography>
          </Box>
        </Alert>
      }
    >
      <Stack gap={2}>
        <PageSection title={t.resourcesTitle} id="resources">
          {/* Resources Section */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: 2,
            }}
          >
            {RESOURCES.map((resource, index) => (
              <LinkCard
                key={index}
                label={t.resources[resource.title]?.title ?? resource.title}
                description={t.resources[resource.title]?.description ?? resource.description}
                icon={resource.icon}
                external_url={resource.url}
              />
            ))}
          </Box>
        </PageSection>
      </Stack>

      {/* Domains and Trends Section */}
      <PageSection title={t.domainsTitle}>
        <Stack gap={4}>
          <Typography>{t.domainsIntro}</Typography>

          <Stack gap={2} id="application-domains">
            <Typography level="h4">{t.applicationDomains}</Typography>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                gap: 2,
              }}
            >
              {DOMAINS.map((domain, index) => (
                <DomainCard key={index} domain={{ ...domain, ...t.domains[domain.title] }} />
              ))}
            </Box>
          </Stack>

          <Stack gap={2} id="technology-trends">
            <Typography level="h4">{t.technologyTrends}</Typography>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                gap: 2,
              }}
            >
              {TECH_TRENDS.map((trend, index) => (
                <DomainCard key={index} domain={{ ...trend, ...t.trends[trend.title] }} />
              ))}
            </Box>
          </Stack>
        </Stack>
      </PageSection>

      {/* Testimonials Section */}
      <PageSection title={t.testimonialsTitle} id="testimonials">
        <Stack gap={4}>
          <Typography>{t.testimonialsIntro}</Typography>

          <Stack gap={2}>
            <Typography level="h4">{t.w3cMembers}</Typography>
            <AccordionGroup disableDivider>
              {TESTIMONIALS.slice(0, 8).map((testimonial) => (
                <TestimonialItem key={testimonial.id} testimonial={testimonial} />
              ))}
            </AccordionGroup>
          </Stack>

          <Stack gap={2}>
            <Typography level="h4">{t.liaisonPartners}</Typography>
            <AccordionGroup disableDivider>
              {TESTIMONIALS.slice(8).map((testimonial) => (
                <TestimonialItem key={testimonial.id} testimonial={testimonial} />
              ))}
            </AccordionGroup>
          </Stack>
        </Stack>
      </PageSection>
    </PageLayout>
  );
}

function DomainCard({ domain }: { domain: Domain }) {
  return (
    <Card
      variant="outlined"
      sx={{
        borderTop: '3px solid',
        borderColor: 'primary.main',
        height: '100%',
      }}
    >
      <Box sx={{ color: 'primary.main', mb: 1.5 }}>{domain.icon}</Box>
      <CardContent>
        <Typography level="title-md" mb={1}>
          {domain.title}
        </Typography>
        <Typography level="body-sm">{domain.description}</Typography>
      </CardContent>
    </Card>
  );
}
