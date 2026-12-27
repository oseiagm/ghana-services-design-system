import type { ReactNode } from 'react';
import type { Level } from './util.js';
export interface CardProps { title: string; href: string; level?: Level; /** A picture above the title. */ media?: ReactNode; children?: ReactNode }
export function Card({ title, href, level = 2, media, children }: CardProps) {
  const Heading = `h${level}` as 'h2';
  return <article className="gs-card">
    {media && <div className="gs-card__media">{media}</div>}
    <div className="gs-card__body"><Heading><a href={href}>{title}</a></Heading>{children}</div>
  </article>;
}
