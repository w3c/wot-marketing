import { ButtonGroup, Stack, Typography } from '@mui/joy';
import { PageSection } from '../PageSection';
import { UserCheck2 } from 'lucide-react';
import DiscordIcon from '@/public/discord.png';
import { LinkButton } from '../LinkButton';
import Image from 'next/image';
import GitHubIcon from '@/public/github.png';
import type { Dictionary } from '@/lib/i18n/dictionaries';

export function WhyJoin({ dict }: { dict: Dictionary }) {
  const t = dict.home.whyJoin;
  return (
    <PageSection title={t.title}>
      <Stack gap={4}>
        <Typography>{t.standards}</Typography>
        <Typography>{t.openness}</Typography>
        <ButtonGroup
          size="lg"
          spacing={1.5}
          sx={{ flexDirection: { xs: 'column', md: 'row' }, width: '100%', maxWidth: 800 }}
        >
          <LinkButton
            fullWidth
            startDecorator={<UserCheck2 />}
            color="primary"
            variant="solid"
            path="/participate/working-group"
          >
            {t.participate}
          </LinkButton>
          <LinkButton
            fullWidth
            startDecorator={<Image src={DiscordIcon} alt="Discord" width={24} />}
            external_url="https://discord.com/invite/RJNYJsEgnb"
          >
            {t.discuss}
          </LinkButton>
          <LinkButton
            fullWidth
            startDecorator={<Image src={GitHubIcon} alt="GitHub" width={24} height={24} />}
            external_url="https://github.com/w3c/wot"
          >
            {t.github}
          </LinkButton>
        </ButtonGroup>
      </Stack>
    </PageSection>
  );
}
