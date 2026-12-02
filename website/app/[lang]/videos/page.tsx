import { AspectRatio, Card, CardContent, CardOverflow, Grid, Link, Stack, Typography } from '@mui/joy';
import { PageLayout } from '@/app/_components/PageLayout';
import { PageSection } from '@/app/_components/PageSection';
import Image, { StaticImageData } from 'next/image';
import { VIDEO_SECTIONS } from '@/lib/videos';
import { getI18n } from '@/lib/i18n/dictionaries';
import { richLinks } from '@/lib/i18n/rich';

export default async function Videos({ params }: PageProps<'/[lang]/videos'>) {
  const { dict } = await getI18n(params);
  const t = dict.videos;
  return (
    <PageLayout title={t.title} subtitle={t.subtitle}>
      {VIDEO_SECTIONS.map((section) => (
        <PageSection key={section.id} title={t.sections[section.id]}>
          {section.descriptionLinks && (
            <Typography sx={{ mb: 3 }}>{richLinks(t.tutorialsDescription, section.descriptionLinks)}</Typography>
          )}
          <Grid container spacing={4}>
            {section.videos.map((video) => (
              <Grid key={video.title} xs={12} md={6}>
                <VideoCard {...video} alternativeLinkLabel={t.alternativeLink} />
              </Grid>
            ))}
          </Grid>
        </PageSection>
      ))}
    </PageLayout>
  );
}

function VideoCard({
  url,
  thumbnail,
  title,
  alternativeUrl,
  alternativeLinkLabel,
}: {
  url: string;
  thumbnail: StaticImageData | string;
  title: string;
  alternativeUrl?: string;
  alternativeLinkLabel: string;
}) {
  return (
    <Card
      variant="outlined"
      sx={{
        height: '100%',
      }}
    >
      <CardOverflow
        sx={{
          '&:hover': {
            outline: '1px solid var(--joy-palette-primary-plainColor)',
          },
        }}
      >
        <AspectRatio ratio="16/9">
          <Link href={url}>
            <Image src={thumbnail} alt={title} fill style={{ objectFit: 'cover' }} />
          </Link>
        </AspectRatio>
      </CardOverflow>

      <CardContent>
        <Stack gap={1} direction="row" justifyContent="space-between" alignItems="baseline">
          <Typography level="title-md">{title}</Typography>
          {alternativeUrl && (
            <Link href={alternativeUrl} level="title-sm">
              {alternativeLinkLabel}
            </Link>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
