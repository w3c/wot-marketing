import { PageLayout } from '@/app/_components/PageLayout';
import { Card, CardContent, Typography, Link, List, ListItem, Stack, CardOverflow, Box } from '@mui/joy';
import { communityGroups } from '@/lib/communityGroups';
import { getI18n } from '@/lib/i18n/dictionaries';

export default async function CommunityGroupsPage({ params }: PageProps<'/[lang]/participate/community-groups'>) {
  const { dict } = await getI18n(params);
  const t = dict.communityGroups;
  // Groups without a translation are shown in English
  const groups = communityGroups.map((group) => ({ ...group, ...t.groups[group.id] }));
  return (
    <PageLayout title={t.title} subtitle={t.subtitle}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1', md: 'repeat(2, 1fr)' }, gap: 2 }}>
        {groups.map((group) => (
          <Card variant="outlined" key={group.id} sx={{ p: 0 }}>
            <Card variant="soft" sx={{ borderBottomRightRadius: 0, borderBottomLeftRadius: 0, py: 1.5 }}>
              <Typography level="title-lg" id={group.id}>
                {group.title}
              </Typography>
            </Card>
            <CardContent sx={{ p: 2, pt: 0.5 }}>
              {group.description.map((desc, index) => (
                <Typography
                  key={`desc-${index}`}
                  sx={{
                    mb: !group.list && !group.afterListDescription && index === group.description.length - 1 ? 2 : 0,
                  }}
                >
                  {desc}
                </Typography>
              ))}

              {group.list && (
                <List marker="disc" sx={{ pl: 3 }} size="sm">
                  {group.list.map((item, index) => (
                    <ListItem key={`list-${index}`} sx={{ display: 'list-item' }}>
                      {item}
                    </ListItem>
                  ))}
                </List>
              )}

              {group.afterListDescription &&
                group.afterListDescription.map((desc, index) => (
                  <Typography
                    key={`after-${index}`}
                    sx={{ mb: index === group.afterListDescription!.length - 1 ? 2 : 0 }}
                  >
                    {desc}
                  </Typography>
                ))}

              <Typography>
                <strong>{group.chairLabel === 'Chair' ? t.chair : t.chairs}:</strong> {group.chairs}
              </Typography>
              <Typography>
                <strong>{t.website}:</strong>{' '}
                <Link href={group.website} target="_blank" rel="noopener noreferrer">
                  {group.website}
                </Link>
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </PageLayout>
  );
}
