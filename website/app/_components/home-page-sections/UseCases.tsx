import { Stack, Typography } from '@mui/joy';
import { PageSection } from '../PageSection';
import { LinkButton } from '../LinkButton';

export function UseCases() {
  return (
    <PageSection title="Use Cases">
      <Stack gap={1}>
        <Typography>
          The Web of Things technologies apply to a variety of domains and unlock use cases. Whether it be industrial
          automation, smart home, infrastructure or agentic systems, you can use WoT for your solution. Find out below
          how the properties, actions, events abstraction over multitude of protocols and domains work.
        </Typography>
        <LinkButton
          path="/use-cases"
          sx={{
            mt: {
              xs: 2,
              md: 4,
            },
          }}
        >
          Explore WoT Use Cases
        </LinkButton>
      </Stack>
    </PageSection>
  );
}
