'use client';
import { useEffect, useState, type ReactNode } from 'react';
import { cookieChoice, setCookieChoice } from '@gsds/core/cookies';
import { Button } from './Button.js';
import { usePart } from './usePart.js';
const english = { title: 'Cookies on {service}', accept: 'Accept extra cookies', reject: 'Reject extra cookies', accepted: 'You accepted extra cookies.', rejected: 'You rejected extra cookies.', see: 'See our cookies' };
export interface CookieBannerProps {
  /** The built-in words, for a page in another language. Give only the ones to change. */
  words?: Partial<typeof english>;
  /** The name of the website or service. */
  service: string;
  /** The page that lists every cookie and lets people change their choice. */
  href: string;
  /** The cookie that remembers the choice. */
  name?: string;
  children?: ReactNode;
}
/** Shows until someone chooses, then closes. The page hears the choice in a "gs:cookies" event on the document. */
export function CookieBanner({ service, href, name = 'gs-cookies', children, words }: CookieBannerProps) {
  const say = { ...english, ...words }, title = say.title.replace('{service}', service);
  const box = usePart<HTMLElement>();
  const [open, setOpen] = useState(false);
  const [spoken, setSpoken] = useState<string>();
  const preview = () => box.current?.closest('[data-gs-preview]');
  useEffect(() => { if (preview() || !cookieChoice(name)) { setOpen(true); setSpoken(''); } }, [name]);
  // A script in the head may have shown it early. From here on, this decides.
  useEffect(() => { if (open) delete document.documentElement.dataset.gsAsk; }, [open]);
  const choose = (choice: 'yes' | 'no') => {
    setOpen(false);
    setSpoken(choice === 'yes' ? say.accepted : say.rejected);
    if (preview()) return;
    setCookieChoice(choice, name);
    document.querySelector('main')?.focus({ preventScroll: true });
  };
  return <>
    <section className="gs-cookie-banner" aria-label={title} data-gs-cookies={name} hidden={!open} ref={box}>
      <h2>{title}</h2>
      <div className="gs-cookie-banner__text">{children ?? <p>We use some cookies to make this service work. We would also like to use extra cookies to see how people use it, so we can improve it.</p>}</div>
      <div className="gs-cookie-banner__actions">
        <Button data-gs-cookies-set="yes" onClick={() => choose('yes')}>{say.accept}</Button>
        <Button data-gs-cookies-set="no" onClick={() => choose('no')}>{say.reject}</Button>
        <a href={href}>{say.see}</a>
      </div>
    </section>
    {spoken !== undefined && <p className="gs-visually-hidden" role="status">{spoken}</p>}
  </>;
}
