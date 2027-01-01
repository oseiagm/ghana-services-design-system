import type { ReactNode } from 'react';
import type { Level } from './util.js';
const english = { phone: 'Phone', email: 'Email', visit: 'Visit', digitalAddress: 'Digital address:' };
export interface ContactDetailsProps {
  /** The built-in words, for a page in another language. Give only the ones to change. */
  words?: Partial<typeof english>;
  title: string; level?: Level;
  phone?: string; hours?: string; email?: string; address?: string;
  /** GhanaPostGPS address. */
  digitalAddress?: string;
  children?: ReactNode;
}
export function ContactDetails({ title, level = 2, phone, hours, email, address, digitalAddress, children, words }: ContactDetailsProps) {
  const say = { ...english, ...words };
  const H = `h${level}` as 'h2';
  return <div className="gs-contact">
    <H>{title}</H>
    <dl>
      {phone && <div><dt>{say.phone}</dt><dd><a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a>{hours && <span>{hours}</span>}</dd></div>}
      {email && <div><dt>{say.email}</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div>}
      {address && <div><dt>{say.visit}</dt><dd>{address}{digitalAddress && <span>{say.digitalAddress} <bdi>{digitalAddress}</bdi></span>}</dd></div>}
    </dl>
    {children}
  </div>;
}
