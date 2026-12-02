'use client';

import { Button } from '@mui/joy';
import { PageLayout } from '../_components/PageLayout';
import Link from 'next/link';
import { localizePath } from '@/lib/i18n/config';
import { useDictionary, useLocale } from '@/lib/i18n/I18nProvider';

export default function NotFound() {
  const dict = useDictionary();
  const lang = useLocale();
  return (
    <PageLayout title={dict.notFound.title} subtitle={dict.notFound.subtitle}>
      <Link href={localizePath(lang, '/')}>
        <Button variant="soft">{dict.common.returnHome}</Button>
      </Link>
    </PageLayout>
  );
}
