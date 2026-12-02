import { usePathname } from 'next/navigation';
import { AppPath, stripLocale } from '@/lib/i18n/config';

export function isSubPath(path: AppPath, parent: AppPath) {
  if (parent === '/') {
    return path === parent;
  }
  return path.startsWith(parent);
}

/** Current pathname without the locale prefix */
export function useTypedPathname() {
  const pathName = usePathname();
  return stripLocale(pathName) as AppPath;
}
