'use client';

import '../../mastodon.css';
import mastodonIcon from '@/public/mastodon.svg';

import Image from 'next/image';
import { Stack } from '@mui/joy';
import { SxProps } from '@mui/joy/styles/types';
import { useEffect } from 'react';
import { PageSection } from '../PageSection';
import { useDictionary } from '@/lib/i18n/I18nProvider';

export function MastodonFeed({ sx }: { sx?: SxProps }) {
  const t = useDictionary().home.mastodon;
  // The feed is on multiple pages and on navigation the script has to be reloaded
  useEffect(() => {
    const scriptId = 'emfed-loader';
    // Remove if already exists to ensure it runs again
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'module';
    script.innerHTML = `
      import { loadAll } from 'https://esm.sh/emfed@1/dist/core.js';
      loadAll();
    `;
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return (
    <Stack gap={2} sx={sx}>
      <PageSection
        title={
          <Stack direction="row" alignItems="center" gap={1}>
            <Image width={24} height={24} alt="Mastodon" src={mastodonIcon} />
            {t.title}
          </Stack>
        }
      >
        <div
          className="mastodon-scroll"
          style={{
            overflowY: 'auto',
            background: '#fff',
            border: '1px solid #dbe7f0',
            borderRadius: 8,
            padding: '0 16px',
            flexGrow: 1,
            minHeight: 0,
            height: '600px',
          }}
        >
          <a className="mastodon-feed" href="https://w3c.social/@wot" data-toot-limit="20">
            {t.linkText}
          </a>
        </div>
      </PageSection>
    </Stack>
  );
}
