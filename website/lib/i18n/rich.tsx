import { Link } from '@mui/joy';
import { Fragment, ReactNode } from 'react';

/**
 * Renders a translation containing markup such as "See our <a0>policy</a0>".
 * Each tag name is mapped to a function rendering the text it encloses.
 */
export function rich(text: string, tags: Record<string, (chunk: string) => ReactNode>): ReactNode {
  // split() yields [text, tagName, enclosedText, text, tagName, enclosedText, ...]
  const parts = text.split(/<(\w+)>(.*?)<\/\1>/g);
  return parts.map((part, index) => {
    if (index % 3 === 0) return part;
    if (index % 3 === 2) return null;
    const chunk = parts[index + 1];
    return <Fragment key={index}>{tags[part]?.(chunk) ?? chunk}</Fragment>;
  });
}

/** Renders the tags <a0>, <a1>, ... of a translation as links to the given URLs */
export function richLinks(text: string, urls: string[]): ReactNode {
  return rich(
    text,
    Object.fromEntries(urls.map((url, index) => [`a${index}`, (chunk: string) => <Link href={url}>{chunk}</Link>]))
  );
}
