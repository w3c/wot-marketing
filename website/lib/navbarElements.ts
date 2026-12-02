import { NavbarElement } from '../app/_components/navbar/Navbar';
import type { Dictionary } from './i18n/dictionaries';

export function getNavbarElements({ nav }: Dictionary): NavbarElement[] {
  return [
    { label: nav.home, path: '/' },
    { label: nav.useCases, path: '/use-cases' },
    {
      label: nav.developers.label,
      description: nav.developers.description,
      subpages: [
        { ...nav.developers.tools, path: '/developers/tools' },
        { ...nav.developers.documentation, path: '/developers/documentation' },
      ],
    },
    { label: nav.videos, path: '/videos' },
    {
      label: nav.participate.label,
      description: nav.participate.description,
      subpages: [
        { ...nav.participate.workingGroup, path: '/participate/working-group' },
        { ...nav.participate.communityGroups, path: '/participate/community-groups' },
      ],
    },
    {
      label: nav.about.label,
      description: nav.about.description,
      subpages: [
        { ...nav.about.contact, path: '/about/contact' },
        { ...nav.about.articles, path: '/about/articles' },
        { ...nav.about.history, path: '/about/history' },
      ],
    },
  ];
}
