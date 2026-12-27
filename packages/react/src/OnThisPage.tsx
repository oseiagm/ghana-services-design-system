'use client';
import { useEffect, useState } from 'react';
import { onMove, sectionInView } from '@ghana-services/core/shared';
import { usePart } from './usePart.js';
export interface OnThisPageProps { title?: string; links: { id: string; label: string }[] }
/** Links to each section, and marks the one people are reading. */
export function OnThisPage({ title = 'On this page', links }: OnThisPageProps) {
  const box = usePart<HTMLElement>();
  const [now, setNow] = useState(-1);
  const ids = links.map((l) => l.id).join(' ');
  useEffect(() => {
    // Look the sections up each time, as React may have replaced them.
    const mark = () => { const parts = ids.split(' ').map((id) => document.getElementById(id)); setNow(parts.every((p) => p !== null) ? sectionInView(parts) : -1); };
    mark();
    return onMove(mark);
  }, [ids]);
  return <nav className="gs-on-this-page" aria-label={title} data-gs-on-this-page="" ref={box}>
    <p>{title}</p>
    <ul>{links.map((l, i) => <li key={l.id}><a href={`#${l.id}`} aria-current={i === now ? 'true' : undefined}>{l.label}</a></li>)}</ul>
  </nav>;
}
