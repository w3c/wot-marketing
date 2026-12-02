import { PageLayout } from '@/app/_components/PageLayout';
import { StyledLink } from '@/app/_components/StyledLink';
import { StyledTable } from '@/app/_components/StyledTable';
import { TASK_FORCES } from '@/lib/taskForces';
import { Stack, Typography } from '@mui/joy';
import { Mail } from 'lucide-react';
import { getI18n } from '@/lib/i18n/dictionaries';

export default async function TaskForcesPage({ params }: PageProps<'/[lang]/participate/working-group/task-forces'>) {
  const { dict } = await getI18n(params);
  const t = dict.taskForces;
  return (
    <PageLayout breadcrumbs={{ startingPath: '/participate/working-group' }} title={t.title} subtitle={t.subtitle}>
      <StyledTable
        header={[
          { label: t.table.active, sx: { width: '60px' } },
          { label: t.table.name, sx: { width: '200px' } },
          { label: t.table.deliverables, sx: { width: '30%' } },
          { label: t.table.leads },
        ]}
        rows={Object.keys(TASK_FORCES).map((taskForceKey) => {
          const taskForce = TASK_FORCES[taskForceKey];
          // Task forces without a translation are shown in English
          const text = t.items[taskForceKey];
          return {
            cells: [
              <Typography key={taskForceKey + 'active'} textAlign={'center'}>
                {taskForce.isActive ? '✓' : '✗'}
              </Typography>,
              <StyledLink key={taskForceKey + 'title'} path={`/participate/working-group/task-forces/${taskForceKey}`}>
                {text?.title ?? taskForce.title}
              </StyledLink>,
              taskForce.deliverables.map((deliverable, index) => {
                return <div key={index}>{text?.deliverables[index]?.name ?? deliverable.name}</div>;
              }),
              <Stack key={taskForceKey + 'leads'}>
                {taskForce.people['TF-Leads']?.map((lead) => (
                  <StyledLink key={lead.name} external_url={`mailto:${lead.href}`} startDecorator={<Mail size={14} />}>
                    {lead.name}
                  </StyledLink>
                ))}
              </Stack>,
            ],
          };
        })}
      />
    </PageLayout>
  );
}
