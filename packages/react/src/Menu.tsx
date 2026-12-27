'use client';
import { useEffect, type ReactNode } from 'react';
import { usePart } from './usePart.js';
/** A drop-down that closes with Escape, when people press or tab outside it, and when they follow a link inside. */
export function Menu({ className, summary, current, children }: { className?: string; summary: ReactNode; current?: boolean; children: ReactNode }) {
  const box = usePart<HTMLDetailsElement>();
  useEffect(() => {
    const outside = (event: Event) => { const menu = box.current; if (menu?.open && !menu.contains(event.target as Node)) menu.open = false; };
    document.addEventListener('click', outside);
    document.addEventListener('focusin', outside);
    return () => { document.removeEventListener('click', outside); document.removeEventListener('focusin', outside); };
  }, []);
  return <details className={className} data-gs-menu="" ref={box}
    onKeyDown={(event) => { const menu = event.currentTarget; if (event.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary')!.focus(); } }}
    onClick={(event) => { if ((event.target as Element).closest('a')) event.currentTarget.open = false; }}>
    <summary aria-current={current ? 'true' : undefined}>{summary}</summary>{children}
  </details>;
}
