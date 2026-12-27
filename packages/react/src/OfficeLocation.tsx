import type { ReactNode } from 'react';
import type { Level } from './util.js';
export interface OfficeLocationProps {
  name: string; address: string; level?: Level;
  /** GhanaPostGPS address. */
  digitalAddress?: string;
  /** A place people know, for those who do not use a map. */
  near?: string;
  hours?: string;
  /** Steps, ramps, lifts and toilets. */
  access?: string;
  /** A link that opens the place in a map. */
  mapHref?: string;
  children?: ReactNode;
}
export function OfficeLocation({ name, address, level = 3, digitalAddress, near, hours, access, mapHref, children }: OfficeLocationProps) {
  const Heading = `h${level}` as 'h3';
  const rows = [['Address', address], ['Digital address', digitalAddress], ['Near', near], ['Open', hours], ['Getting in', access]].filter(([, value]) => value);
  return <div className="gs-office">
    <Heading>{name}</Heading>
    <dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    {mapHref && <p><a href={mapHref}>Find it on a map<span className="gs-visually-hidden">: {name}</span></a></p>}
    {children}
  </div>;
}
