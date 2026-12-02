import Link from 'next/link';
import Image from 'next/image';
import { useDictionary } from '@/lib/i18n/I18nProvider';

export function NavigationDrawerFooter() {
  const dict = useDictionary();
  return (
    <Link href="https://www.w3.org/" style={{ alignSelf: 'start' }}>
      <Image
        src="https://www.w3.org/assets/logos/w3c-2025/svg/w3c.svg"
        alt={dict.nav.w3cLogoAlt}
        width={36}
        height={36}
      />
    </Link>
  );
}
