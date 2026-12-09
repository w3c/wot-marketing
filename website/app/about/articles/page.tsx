import { LinkButton } from '@/app/_components/LinkButton';
import { PageLayout } from '@/app/_components/PageLayout';
import { PageSection } from '@/app/_components/PageSection';
import { StyledTable } from '@/app/_components/StyledTable';
import { ARTICLES } from '@/lib/articles';
import { ExternalLink } from 'lucide-react';
import RESEARCH_PAPERS from '@/lib/generated/researchPapers.json';
import { Alert, Link, Stack } from '@mui/joy';

function formatPartialDate(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(Date.UTC(year, (month ?? 1) - 1, day ?? 1)).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: month ? 'long' : undefined,
    day: day ? 'numeric' : undefined,
    timeZone: 'UTC',
  });
}

export default function Articles() {
  return (
    <PageLayout
      title="Publications"
      subtitle={
        <>
          This page collects publications about the W3C Web of Things. See our{' '}
          <Link href="https://github.com/w3c/wot-marketing/blob/main/Article_Policy.md">policy document</Link> for
          curation details.
        </>
      }
    >
      <PageSection
        title="Articles and Press Releases"
        action={
          <LinkButton
            size="sm"
            endDecorator={<ExternalLink size={14} />}
            external_url="https://github.com/w3c/wot-marketing/issues/new?template=article.yaml"
          >
            Submit an article
          </LinkButton>
        }
      >
        <Stack gap={2}>
          <Alert sx={{ display: 'block' }} variant="outlined">
            Note that the W3C does not guarantee the validity of the publications. When searching for other
            publications, include the &quot;W3C&quot; keyword to find content related to our standardization work. See
            also <Link href="https://en.wikipedia.org/wiki/Web_of_Things">Wikipedia</Link>.
          </Alert>
          <StyledTable
            header={[
              { label: 'Publication', sx: { minWidth: '50px' } },
              { label: 'Type', sx: { width: '150px' } },
              { label: 'Publisher', sx: { width: '130px' } },
              { label: 'Date', sx: { width: '140px' } },
              { label: 'Link', sx: { width: '50px' } },
            ]}
            rows={ARTICLES.map((article) => ({
              cells: [
                article.title,
                article.type,
                article.publisher,
                article.date,
                <Link href={article.url} key={article.url} sx={{ display: 'flex', justifyContent: 'center' }}>
                  <ExternalLink size={17} />
                </Link>,
              ],
            }))}
            // Remove the type column on small screens to save space, as it is less important than the other columns and often contains
            sx={{
              '& th:nth-child(2), & th:nth-child(3), & td:nth-child(2), & td:nth-child(3)': {
                display: { xs: 'none', sm: 'table-cell' },
              },
            }}
          />
        </Stack>
      </PageSection>
      <PageSection
        title="Research Papers"
        action={
          <LinkButton
            size="sm"
            endDecorator={<ExternalLink size={14} />}
            external_url="https://github.com/w3c/wot-marketing/issues/new?template=research-paper.yaml"
          >
            Submit a research paper
          </LinkButton>
        }
      >
        <Stack gap={2}>
          <Alert variant="outlined">
            All research papers related to the WoT with a DOI number are accepted to this list.
          </Alert>
          <StyledTable
            header={[
              { label: 'Title', sx: { minWidth: '50px' } },
              { label: 'Authors', sx: { minWidth: '50px' } },
              { label: 'Type', sx: { width: '100px' } },
              { label: 'Publisher', sx: { width: '130px' } },
              { label: 'Date', sx: { width: '140px' } },
              { label: 'Link', sx: { width: '50px' } },
            ]}
            // Partial ISO dates sort correctly as strings; less precise dates follow more precise ones within the same period
            rows={[...RESEARCH_PAPERS]
              .sort((a, b) => b.date.localeCompare(a.date))
              .map((paper) => ({
                cells: [
                  paper.title,
                  paper.authors.join(', '),
                  paper.type,
                  paper.publisher,
                  formatPartialDate(paper.date),
                  <Link href={paper.link} key={paper.link} sx={{ display: 'flex', justifyContent: 'center' }}>
                    <ExternalLink size={17} />
                  </Link>,
                ],
              }))}
            // Remove the authors column on small screens to save space, as it is less important than the other columns and often contains
            sx={{
              '& th:nth-child(2), & th:nth-child(3), & td:nth-child(2), & td:nth-child(3)': {
                display: { xs: 'none', sm: 'table-cell' },
              },
            }}
          />
        </Stack>
      </PageSection>
    </PageLayout>
  );
}
