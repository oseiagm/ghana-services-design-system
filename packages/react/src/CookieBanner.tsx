'use client';
import { useEffect, useState, type ReactNode } from 'react';
import { cookieChoice, setCookieChoice } from '@ghana-services/core/cookies';
import { Button } from './Button.js';
import { usePart } from './usePart.js';
export interface CookieBannerProps {
  /** The name of the website or service. */
  service: string;
  /** The page that lists every cookie and lets people change their choice. */
  href: string;
  /** The cookie that remembers the choice. */
  name?: string;
  children?: ReactNode;
}
/** Shows until someone chooses, then closes. The page hears the choice in a "gs:cookies" event on the document. */
export function CookieBanner({ service, href, name = 'gs-cookies', children }: CookieBannerProps) {
  const box = usePart<HTMLElement>();
  const [open, setOpen] = useState(false);
  const [spoken, setSpoken] = useState<string>();
  const preview = () => box.current?.closest('[data-gs-preview]');
  useEffect(() => { if (preview() || !cookieChoice(name)) { setOpen(true); setSpoken(''); } }, [name]);
  const choose = (choice: 'yes' | 'no') => {
    setOpen(false);
    setSpoken(`You ${choice === 'yes' ? 'accepted' : 'rejected'} extra cookies.`);
    if (preview()) return;
    setCookieChoice(choice, name);
    document.querySelector('main')?.focus({ preventScroll: true });
  };
  return <>
    <section className="gs-cookie-banner" aria-label={`Cookies on ${service}`} data-gs-cookies={name} hidden={!open} ref={box}>
      <h2>Cookies on {service}</h2>
      <div className="gs-cookie-banner__text">{children ?? <p>We use some cookies to make this service work. We would also like to use extra cookies to see how people use it, so we can improve it.</p>}</div>
      <div className="gs-cookie-banner__actions">
        <Button data-gs-cookies-set="yes" onClick={() => choose('yes')}>Accept extra cookies</Button>
        <Button data-gs-cookies-set="no" onClick={() => choose('no')}>Reject extra cookies</Button>
        <a href={href}>See our cookies</a>
      </div>
    </section>
    {spoken !== undefined && <p className="gs-visually-hidden" role="status">{spoken}</p>}
  </>;
}
