'use client';

import { PageLayout } from '../_components/PageLayout';
import Link from 'next/link';
import { Button, ButtonGroup } from '@mui/joy';
import { Home, RotateCw } from 'lucide-react';
import { localizePath } from '@/lib/i18n/config';
import { useDictionary, useLocale } from '@/lib/i18n/I18nProvider';
import { useTypedPathname } from '@/lib/utils/path';

export default function Error() {
  const path = useTypedPathname();
  const dict = useDictionary();
  const lang = useLocale();
  return (
    <PageLayout title={dict.error.title} subtitle={dict.error.subtitle}>
      <ButtonGroup variant="soft" color="neutral" spacing={2}>
        <Button startDecorator={<RotateCw size={18} />} onClick={() => window.location.reload()}>
          {dict.error.refresh}
        </Button>
        {path !== '/' && (
          <Link href={localizePath(lang, '/')}>
            <Button startDecorator={<Home size={18} />}>{dict.common.returnHome}</Button>
          </Link>
        )}
      </ButtonGroup>
    </PageLayout>
  );
}
