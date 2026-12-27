'use client';
import { useEffect, type MouseEvent } from 'react';
import { usePart } from './usePart.js';
export interface ErrorSummaryProps {
  errors: { text: string; href: string }[];
  title?: string;
  /** Moves focus here when the summary appears. Turn it on when a form comes back with errors. To move focus again after another try, give the summary a new key. */
  focus?: boolean;
}
export function ErrorSummary({ errors, title = 'There is a problem', focus }: ErrorSummaryProps) {
  const box = usePart<HTMLDivElement>();
  useEffect(() => { if (focus) box.current?.focus(); }, []);
  const go = (event: MouseEvent) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    const field = link && document.getElementById(link.hash.slice(1));
    if (!field) return;
    event.preventDefault();
    (field.closest('fieldset') ?? field.closest('.gs-field') ?? field).scrollIntoView({ block: 'start' });
    field.focus({ preventScroll: true });
  };
  return <div className="gs-error-summary" tabIndex={-1} role="group" aria-label={title} data-gs-focus={focus || undefined} ref={box} onClick={go}>
    <h2>{title}</h2>
    <ul>{errors.map((e, i) => <li key={i}><a href={e.href}>{e.text}</a></li>)}</ul>
  </div>;
}
