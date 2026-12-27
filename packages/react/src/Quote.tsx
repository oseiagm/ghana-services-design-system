import type { ReactNode } from 'react';
export interface QuoteProps {
  /** The person who said it. Get their permission first. */
  name: string; role?: string;
  /** Where the words come from, such as a speech or report. */
  source?: string; href?: string;
  children?: ReactNode;
}
export function Quote({ name, role, source, href, children }: QuoteProps) {
  return <figure className="gs-quote">
    <blockquote cite={href}>{children}</blockquote>
    <figcaption><strong>{name}</strong>{role && <span>{role}</span>}{source && <cite>{href ? <a href={href}>{source}</a> : source}</cite>}</figcaption>
  </figure>;
}
