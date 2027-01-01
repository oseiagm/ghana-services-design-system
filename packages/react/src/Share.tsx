'use client';
import { useEffect, useRef, useState } from 'react';
import { Button } from './Button.js';
import { usePart, useReady } from './usePart.js';
const english = { email: 'Email', copy: 'Copy link', copied: 'Link copied', failed: 'Could not copy' };
export interface ShareProps {
  /** The full address of the page. */
  url: string; title: string; label?: string;
  /** The words on the buttons, for a page in another language. */
  words?: Partial<typeof english>;
}
export function Share({ url, title, label = 'Share this page', words }: ShareProps) {
  const say = { ...english, ...words };
  const box = usePart<HTMLDivElement>();
  const ready = useReady();
  const [said, setSaid] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const text = encodeURIComponent(`${title} ${url}`);
  // The other ways to share are ordinary links. Copying needs a secure page.
  const canCopy = ready && !!navigator.clipboard;
  const copy = async () => {
    let result = say.copied;
    try { await navigator.clipboard.writeText(url); } catch { result = say.failed; }
    setSaid(result);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSaid(''), 4000);
  };
  return <div className="gs-share" data-gs-share={url} data-copied={words?.copied} data-failed={words?.failed} ref={box}>
    <p>{label}</p>
    <ul>
      <li><Button variant="secondary" href={`https://wa.me/?text=${text}`}>WhatsApp</Button></li>
      <li><Button variant="secondary" href={`mailto:?subject=${encodeURIComponent(title)}&body=${text}`}>{say.email}</Button></li>
      <li hidden={!canCopy}><Button variant="secondary" icon="link" onClick={copy}>{said || say.copy}</Button></li>
    </ul>
    {canCopy && <p className="gs-visually-hidden" role="status">{said}</p>}
  </div>;
}
