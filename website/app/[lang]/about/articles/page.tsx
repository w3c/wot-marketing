import { PageLayout } from '@/app/_components/PageLayout';
import { PageSection } from '@/app/_components/PageSection';
import { StyledTable } from '@/app/_components/StyledTable';
import { ARTICLES } from '@/lib/articles';
import { ExternalLink } from 'lucide-react';
import RESEARCH_PAPERS from '@/lib/generated/researchPapers.json';
import { Alert, Link, Stack } from '@mui/joy';
import { localizeDate } from '@/lib/i18n/dates';
import { getI18n } from '@/lib/i18n/dictionaries';
import { rich, richLinks } from '@/lib/i18n/rich';

export default async function Articles({ params }: PageProps<'/[lang]/about/articles'>) {
  const { lang, dict } = await getI18n(params);
  const t = dict.articles;
  return (
    <PageLayout
      title={t.title}
      subtitle={richLinks(t.subtitle, ['https://github.com/w3c/wot-marketing/blob/main/Article_Policy.md'])}
    >
      <PageSection title={t.articlesTitle}>
        <Stack gap={2}>
          <Alert sx={{ display: 'block' }} variant="outlined">
            {richLinks(t.articlesNote, ['https://en.wikipedia.org/wiki/Web_of_Things'])}
          </Alert>
          <StyledTable
            header={[
              { label: t.table.publication, sx: { minWidth: '50px' } },
              { label: t.table.type, sx: { width: '150px' } },
              { label: t.table.publisher, sx: { width: '130px' } },
              { label: t.table.date, sx: { width: '140px' } },
              { label: t.table.link, sx: { width: '50px' } },
            ]}
            rows={ARTICLES.map((article) => ({
              cells: [
                article.title,
                t.types[article.type] ?? article.type,
                article.publisher,
                localizeDate(article.date, lang),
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
      <PageSection title={t.researchTitle}>
        <Stack gap={2}>
          <Alert variant="outlined" sx={{ display: 'block' }}>
            {rich(t.researchNote, {
              a0: (chunk) => (
                <Link href="https://github.com/w3c/wot-marketing/issues/new" sx={{ fontSize: '14px' }}>
                  {chunk}
                </Link>
              ),
            })}
          </Alert>
          <StyledTable
            header={[
              { label: t.table.title, sx: { minWidth: '50px' } },
              { label: t.table.authors, sx: { minWidth: '50px' } },
              { label: t.table.type, sx: { width: '100px' } },
              { label: t.table.publisher, sx: { width: '130px' } },
              { label: t.table.date, sx: { width: '140px' } },
              { label: t.table.link, sx: { width: '50px' } },
            ]}
            rows={RESEARCH_PAPERS.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(
              (paper) => ({
                cells: [
                  paper.title,
                  paper.authors.join(', '),
                  t.types[paper.type] ?? paper.type,
                  paper.publisher,
                  new Date(paper.date).toLocaleDateString(lang === 'en' ? 'en-GB' : lang, {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  }),
                  <Link href={paper.link} key={paper.link} sx={{ display: 'flex', justifyContent: 'center' }}>
                    <ExternalLink size={17} />
                  </Link>,
                ],
              })
            )}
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
