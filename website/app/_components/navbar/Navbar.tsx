'use client';

import { Box, Card, Stack, Typography } from '@mui/joy';
import wotLogo from '@/public/wot-logo.svg';
import Image from 'next/image';
import Link from 'next/link';
import { DesktopNavbar } from './DesktopNavbar';
import { DesktopSubnavigation } from './DesktopSubnavigation';
import { MobileNavbar } from './MobileNavbar';
import { useState, useRef, useEffect } from 'react';
import { TabletNavbar } from './TabletNavbar';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useTypedPathname } from '@/lib/utils/path';
import { AppPath, localizePath } from '@/lib/i18n/config';
import { useDictionary, useLocale } from '@/lib/i18n/I18nProvider';
import { getNavbarElements } from '@/lib/navbarElements';

export type NavbarPage = {
  label: string;
  path: AppPath;
};

export type NavbarSubpages = {
  label: string;
  description: string;
  subpages: {
    label: string;
    path: AppPath;
    description: string;
  }[];
};

export type NavbarElement = NavbarPage | NavbarSubpages;

export function Navbar() {
  const pathName = useTypedPathname();
  const dict = useDictionary();
  const lang = useLocale();
  const elements = getNavbarElements(dict);
  const [isSubnavigationOpen, setIsSubnavigationOpen] = useState(false);
  const [activeSubnavigation, setActiveSubnavigation] = useState<NavbarSubpages | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsSubnavigationOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <Box
      ref={navRef}
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}
    >
      {/* Desktop subnavigation - hidden below lg */}
      <Box sx={{ display: { xs: 'none', lg: 'block' } }}>
        <DesktopSubnavigation
          subnavigation={activeSubnavigation}
          isOpen={isSubnavigationOpen}
          setOpen={setIsSubnavigationOpen}
          pathName={pathName}
        />
      </Box>
      <Card
        variant="plain"
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: 'sm',
          px: 2,
          py: 1,
          position: 'relative',
          zIndex: 10, // Ensures the Card stays above the subnavigation
          minHeight: '67.5px',
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="baseline"
          sx={{ width: '100%', maxWidth: '1800px' }}
        >
          <Box
            component={Link}
            href={localizePath(lang, '/')}
            sx={{ minWidth: { lg: '250px' }, textDecoration: 'none' }}
            onClick={() => setIsSubnavigationOpen(false)}
          >
            <Stack direction="row" alignItems="center" gap={2}>
              <Image src={wotLogo} width={80} alt={dict.nav.logoAlt} />
              <Typography level="h3" color="primary" sx={{ display: { xs: 'none', sm: 'block' } }}>
                Web of Things
              </Typography>
            </Stack>
          </Box>

          {/* Desktop navigation - hidden below lg */}
          <Box sx={{ display: { xs: 'none', lg: 'contents' } }}>
            <DesktopNavbar
              elements={elements}
              pathName={pathName}
              setActiveSubnavigation={setActiveSubnavigation}
              activeSubnavigation={activeSubnavigation}
              isSubnavigationOpen={isSubnavigationOpen}
              setIsSubnavigationOpen={setIsSubnavigationOpen}
            />
          </Box>

          <Stack direction="row" alignItems="center" gap={0.5} sx={{ display: { lg: 'none' }, alignSelf: 'center' }}>
            <LanguageSwitcher />

            {/* Tablet navigation - visible only at sm and md */}
            <Box sx={{ display: { xs: 'none', sm: 'flex' } }}>
              <TabletNavbar elements={elements} currentPage={pathName} />
            </Box>

            {/* Mobile navigation - visible only at xs */}
            <Box sx={{ display: { xs: 'flex', sm: 'none' } }}>
              <MobileNavbar elements={elements} currentPage={pathName} />
            </Box>
          </Stack>
        </Stack>
      </Card>
    </Box>
  );
}
