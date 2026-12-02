import { notFound } from 'next/navigation';

// Renders the localized not-found page for unknown URLs below a locale, e.g. /de/unknown
export default function CatchAllPage() {
  notFound();
}
