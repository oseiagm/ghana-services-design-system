import type { ReactNode } from 'react';
import type { Level } from './util.js';
export interface ContactDetailsProps {
  title: string; level?: Level;
  phone?: string; hours?: string; email?: string; address?: string;
  /** GhanaPostGPS address. */
  digitalAddress?: string;
  children?: ReactNode;
}
export function ContactDetails({ title, level = 2, phone, hours, email, address, digitalAddress, children }: ContactDetailsProps) {
  const H = `h${level}` as 'h2';
  return <div className="gs-contact">
    <H>{title}</H>
    <dl>
      {phone && <div><dt>Phone</dt><dd><a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a>{hours && <span>{hours}</span>}</dd></div>}
      {email && <div><dt>Email</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div>}
      {address && <div><dt>Visit</dt><dd>{address}{digitalAddress && <span>Digital address: {digitalAddress}</span>}</dd></div>}
    </dl>
    {children}
  </div>;
}
