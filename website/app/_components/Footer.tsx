'use client';

import { Card, Link, Tooltip, Typography } from '@mui/joy';
import { useDictionary } from '@/lib/i18n/I18nProvider';
import { rich } from '@/lib/i18n/rich';

export function Footer() {
  const { footer } = useDictionary();
  return (
    <Card
      sx={{
        p: 0.5,
        gap: 0,
        borderRadius: 0,
        alignItems: 'center',
        mt: 6,
      }}
    >
      <Typography level="title-sm">{footer.copyright}</Typography>
      <Typography level="title-sm" textAlign="center">
        {rich(footer.rules, {
          w3c: (chunk) => (
            <Tooltip title={footer.w3cName} variant="plain" size="lg">
              <Typography
                level="title-sm"
                sx={{ display: 'inline', cursor: 'help', textDecoration: 'underline dotted' }}
              >
                {chunk}
              </Typography>
            </Tooltip>
          ),
        })}
      </Typography>
      <Typography level="body-xs" textColor="text.tertiary" sx={{ mt: 0.5 }}>
        {rich(footer.hostedOn, {
          a: (chunk) => (
            <Link href="https://www.netlify.com/" color="neutral">
              {chunk}
            </Link>
          ),
        })}
      </Typography>
    </Card>
  );
}
