import type { ReactNode } from 'react';
import type { Level } from './util.js';
export interface PersonCardProps {
  name: string; role: string; level?: Level;
  /** A page about this person. Leave it out if there is not one. */
  href?: string;
  /** A picture of them. Without one, their initials show. */
  photo?: ReactNode;
  children?: ReactNode;
}
export function PersonCard({ name, role, level = 3, href, photo, children }: PersonCardProps) {
  const Heading = `h${level}` as 'h3';
  // Titles such as Dr. and Hon. are not part of the initials.
  const initials = name.split(/\s+/).filter((w) => /^\p{Lu}/u.test(w) && !/^\p{L}{2,}\.$/u.test(w)).map((w) => w[0]);
  return <article className="gs-person">
    <div className="gs-person__photo">{photo ?? <span aria-hidden="true">{initials[0]}{initials.length > 1 && initials.at(-1)}</span>}</div>
    <div className="gs-person__body"><Heading>{href ? <a href={href}>{name}</a> : name}</Heading><p className="gs-person__role">{role}</p>{children}</div>
  </article>;
}
