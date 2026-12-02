import { AppPath } from './i18n/config';

// Destinations have no locale prefix, it is added by proxy.ts
interface Redirect {
  source: string;
  destination: AppPath;
}

export const REDIRECTS: Redirect[] = [
  {
    source: '/wg',
    destination: '/participate/working-group',
  },
  {
    source: '/cg',
    destination: '/participate/community-groups',
  },
  {
    source: '/activities/task-forces',
    destination: '/participate/working-group/task-forces',
  },
  {
    source: '/activities/task-forces/:slug',
    destination: '/participate/working-group/task-forces/:slug',
  },
  {
    source: '/activities/events',
    destination: '/participate/working-group/events',
  },
  {
    source: '/activities/meetings',
    destination: '/participate/working-group',
  },
  { source: '/developers', destination: '/developers/tools' },
  {
    source: '/documentation',
    destination: '/developers/documentation',
  },
  {
    source: '/participate',
    destination: '/',
  },
  {
    source: '/about',
    destination: '/',
  },
];
