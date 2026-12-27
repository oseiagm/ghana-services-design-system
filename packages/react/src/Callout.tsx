import type { ReactNode } from 'react';
import type { Level } from './util.js';
export interface CalloutProps { title?: string; level?: Level; children?: ReactNode }
export function Callout({ title, level = 2, children }: CalloutProps) {
  const H = `h${level}` as 'h2';
  return <div className="gs-callout">{title && <H>{title}</H>}{children}</div>;
}
