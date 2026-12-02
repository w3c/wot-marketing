import { PageLayout } from '@/app/_components/PageLayout';
import { PageSection } from '@/app/_components/PageSection';
import { Alert, Link, List, ListItem, Stack, Typography } from '@mui/joy';
import { TASK_FORCES } from '@/lib/taskForces';
import { notFound } from 'next/navigation';
import { Mail, User } from 'lucide-react';
import { getI18n } from '@/lib/i18n/dictionaries';

export function generateStaticParams() {
  return Object.keys(TASK_FORCES).map((slug) => ({
    slug,
  }));
}

export default async function TaskForceDynamicPage(
  props: PageProps<'/[lang]/participate/working-group/task-forces/[slug]'>
) {
  const { dict } = await getI18n(props.params);
  const t = dict.taskForces;
  const params = await props.params;
  const slug = params.slug;
  const pageData = TASK_FORCES[slug];

  if (!pageData) {
    notFound();
  }

  // Texts without a translation are shown in English
  const text = t.items[slug];
  const tasks = text?.tasks ?? pageData.tasks;

  return (
    <PageLayout
      breadcrumbs={{
        startingPath: '/participate/working-group',
      }}
      title={text?.title ?? pageData.title}
      banner={
        <Alert color={pageData.isActive ? 'success' : 'danger'} size="sm" sx={{ width: 'fit-content' }}>
          <Typography level="title-sm">{pageData.isActive ? t.status.active : t.status.suspended}</Typography>
        </Alert>
      }
      subtitle={text?.description ?? pageData.description}
    >
      {pageData.deliverables.map((deliverable, index) => {
        return (
          <PageSection title={t.deliverableTypes[deliverable.type]} key={index}>
            <Stack gap={2}>
              <Typography level="title-lg">{text?.deliverables[index]?.name ?? deliverable.name}</Typography>
              <Typography>{text?.deliverables[index]?.description ?? deliverable.description}</Typography>
            </Stack>
          </PageSection>
        );
      })}

      {tasks && (
        <PageSection title={t.tasks}>
          {tasks.map((task, index) => (
            <Stack key={index}>
              <Typography>{task.description}</Typography>
              <List marker="disc" size="md">
                {task.taskList.map((taskItem) =>
                  taskItem.subTasks.length > 0 ? (
                    <ListItem nested key={taskItem.name}>
                      <ListItem>{taskItem.name}</ListItem>
                      <List marker="circle" size="sm">
                        {taskItem.subTasks.map((sub) => (
                          <ListItem key={sub}>{sub}</ListItem>
                        ))}
                      </List>
                    </ListItem>
                  ) : (
                    <ListItem key={taskItem.name}>{taskItem.name}</ListItem>
                  )
                )}
              </List>
            </Stack>
          ))}
        </PageSection>
      )}

      <PageSection title={t.people}>
        <Stack gap={2}>
          {Object.entries(pageData.people).map(([role, peopleList]) => (
            <div key={role}>
              <Typography level="title-md">{t.roles[role] ?? role}:</Typography>
              <Stack>
                {peopleList.map((person, index) =>
                  person.href ? (
                    <Link key={index} href={person.href} startDecorator={<Mail size={16} />}>
                      {person.name}
                    </Link>
                  ) : (
                    <Stack key={index} direction="row" alignItems="center" gap={1}>
                      <User size={16} />
                      {person.name}
                    </Stack>
                  )
                )}
              </Stack>
            </div>
          ))}
        </Stack>
      </PageSection>

      <PageSection title={t.resources}>
        <List marker="disc" size="sm">
          {pageData.resources.map((resource, index) => (
            <ListItem key={resource.url}>
              <Link href={resource.url}>{text?.resources[index] ?? resource.label}</Link>
            </ListItem>
          ))}
        </List>
      </PageSection>
    </PageLayout>
  );
}
