import type { ReactNode } from 'react';
interface Link { label: string; href: string }
const english = { digitalAddress: 'Digital address:', phone: 'Phone:', email: 'Email:', follow: 'Follow us' };
export interface FooterProps {
  /** The built-in words, for a page in another language. Give only the ones to change. */
  words?: Partial<typeof english>;
  /** The office, shown beside its mark. */
  name?: string;
  /** Shown under the name, such as "Republic of Ghana". */
  parent?: string;
  columns?: { title: string; links: Link[] }[];
  /** How to reach the office. Leave out any you do not have. */
  contact?: { address?: string; /** From Ghana Post, such as GA-000-0000. */ digitalAddress?: string; phone?: string; email?: string; hours?: string };
  /** Your accounts elsewhere, by name. */
  social?: Link[];
  /** Privacy, accessibility and other links every page needs. */
  legal?: Link[];
  /** A picture beside the name. */
  mark?: ReactNode;
  /** A picture at the end of the last line. */
  logo?: ReactNode;
  children?: ReactNode;
}
const list = (links: Link[], className?: string) => <ul className={className}>{links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>;
export function Footer({ name, parent, columns = [], contact, social = [], legal = [], mark, logo, children, words }: FooterProps) {
  const say = { ...english, ...words };
  const lead = name || contact || social.length > 0;
  return <footer className="gs-footer">
    {(lead || columns.length > 0) && <div className="gs-footer__main">
      {lead && <div className="gs-footer__lead">
        {name && <div className="gs-footer__brand">{mark && <>{mark}<span className="gs-footer__rule" aria-hidden="true"></span></>}<p>{name}{parent && <small> {parent}</small>}</p></div>}
        {contact && <address>
          {contact.address && <p>{contact.address}</p>}
          {contact.digitalAddress && <p>{say.digitalAddress} <bdi>{contact.digitalAddress}</bdi></p>}
          {contact.phone && <p>{say.phone} <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}>{contact.phone}</a></p>}
          {contact.email && <p>{say.email} <a href={`mailto:${contact.email}`}>{contact.email}</a></p>}
          {contact.hours && <p>{contact.hours}</p>}
        </address>}
        {social.length > 0 && <div className="gs-footer__social"><p>{say.follow}</p>{list(social)}</div>}
      </div>}
      {columns.length > 0 && <div className="gs-footer__links">{columns.map((c) => <div key={c.title}><h2>{c.title}</h2>{list(c.links)}</div>)}</div>}
    </div>}
    <div className="gs-footer__base"><div>{legal.length > 0 && list(legal, 'gs-footer__legal')}{children}</div>{logo}</div>
  </footer>;
}
