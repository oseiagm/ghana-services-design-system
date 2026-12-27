'use client';
import { useEffect } from 'react';
import { leave, onThreeShifts } from '@ghana-services/core/shared';
import { Button } from './Button.js';
import { usePart } from './usePart.js';
export interface ExitThisPageProps {
  /** An ordinary website that nobody would wonder about, such as a weather page. */
  href: string;
}
/** Clears the screen at once and leaves, without adding this page to the Back button. Pressing Shift three times does the same. */
export function ExitThisPage({ href }: ExitThisPageProps) {
  const link = usePart<HTMLAnchorElement>();
  useEffect(() => (link.current?.closest('[data-gs-preview]') ? undefined : onThreeShifts(() => leave(href))), [href]);
  return <div className="gs-exit"><Button variant="danger" href={href} rel="nofollow noreferrer" data-gs-exit="" ref={link} onClick={(event) => { event.preventDefault(); leave(href); }}>Exit this page</Button></div>;
}
