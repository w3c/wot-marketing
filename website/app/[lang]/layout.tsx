import '../globals.css';
import ThemeRegistry from '../_theme/ThemeRegistry';
import { Metadata } from 'next';
import { Navbar } from '../_components/navbar/Navbar';
import { Footer } from '../_components/Footer';
import { Box, Stack } from '@mui/joy';
import { LOCALES } from '@/lib/i18n/config';
import { getI18n } from '@/lib/i18n/dictionaries';
import { I18nProvider } from '@/lib/i18n/I18nProvider';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { dict } = await getI18n(params);
  return dict.metadata;
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang, dict } = await getI18n(params);
  return (
    <html lang={lang}>
      <head>
        {/* Mastodon integration */}
        <link rel="me" href="https://w3c.social/@wot" />
      </head>
      <body>
        <ThemeRegistry>
          <I18nProvider lang={lang} dict={dict}>
            <Stack minHeight="100vh">
              <Navbar />
              <Box component="main" flex={1}>
                {children}
              </Box>
              <Footer />
            </Stack>
          </I18nProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
