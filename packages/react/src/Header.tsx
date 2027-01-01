'use client';
import { useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { Icon } from './Icon.js';
import { Menu } from './Menu.js';
import { usePart, useReady } from './usePart.js';
import type { FormAction } from './util.js';
interface Link { label: string; href: string; current?: boolean }
const english = { quick: 'Quick links', menu: 'Menu', close: 'Close', search: 'Search', searchLabel: 'Search this website', overview: '{name} overview' };
export interface HeaderProps {
  /** The built-in words, for a page in another language. Give only the ones to change. */
  words?: Partial<typeof english>;
  name: string;
  /** Shown under the name, such as "Republic of Ghana" or the ministry an agency belongs to. */
  parent?: string;
  href?: string;
  /** Green is one solid block. White and gold put the name on a light band above a green menu. */
  tone?: 'green' | 'white' | 'gold';
  label?: string;
  /** The main menu. Give a link its own `links` to make it open. */
  links?: (Link & { links?: Link[]; /** Marks the section when the page is in it but not in the menu. */ within?: boolean })[];
  /** A few small links above the name, such as contact or careers. */
  quick?: Link[];
  /** Where the search form goes. `name` is the word it sends, and starts as "q". */
  search?: { action: Exclude<FormAction, undefined>; name?: string; label?: string };
  /** A picture beside the name. */
  logo?: ReactNode;
  /** Something at the end of the top row, such as an account menu. */
  action?: ReactNode;
  /** Something after the small links, such as a dark mode button. */
  quickAction?: ReactNode;
}
export function Header({ name, parent, href = '/', tone = 'green', label = 'Main', links = [], quick = [], search, logo, action, quickAction, words }: HeaderProps) {
  const say = { ...english, ...words };
  const box = usePart<HTMLElement>();
  const ready = useReady();
  const [open, setOpen] = useState(false);
  const folds = links.length > 0 || search;
  const button = () => box.current!.querySelector<HTMLButtonElement>('.gs-header__menu');
  const keys = (event: KeyboardEvent) => { if (event.key === 'Escape' && open && button()?.offsetParent) { setOpen(false); button()!.focus(); } };
  const follow = (event: MouseEvent) => { if ((event.target as Element).closest('a')) setOpen(false); };
  const a = (l: Link & { within?: boolean }) => <a href={l.href} aria-current={l.current ? 'page' : l.within ? 'true' : undefined}>{l.label}</a>;
  const fold = ready && folds ? { 'data-gs-menu-ready': '', 'data-closed': open ? undefined : '' } : {};
  return <header className={tone === 'green' ? 'gs-header' : `gs-header gs-header--${tone}`} {...fold} ref={box} onKeyDown={keys}>
    {quick.length > 0 && <nav className="gs-header__quick" aria-label={say.quick}><ul>{quick.map((l) => <li key={l.label}>{a(l)}</li>)}{quickAction && <li>{quickAction}</li>}</ul></nav>}
    <div className="gs-header__top">
      <a className="gs-header__brand" href={href}>
        {logo && <><span className="gs-header__logo">{logo}</span><span className="gs-header__rule" aria-hidden="true"></span></>}
        <span>{name}{parent && <small> {parent}</small>}</span>
      </a>
      {/* Safari does not focus a button when people click it, so do it here. Escape needs it. */}
      {folds && <button className="gs-header__menu" type="button" hidden={!ready} aria-expanded={ready ? open : undefined} onClick={(event) => { event.currentTarget.focus(); setOpen(!open); }}><span><Icon name="menu" />{say.menu}</span><span><Icon name="close" />{say.close}</span></button>}
      {search && <form className="gs-header__search" role="search" action={search.action}><input type="search" name={search.name ?? 'q'} aria-label={search.label ?? say.searchLabel} placeholder={say.search} /><button type="submit"><Icon name="search" label={say.search} /></button></form>}
      {action}
    </div>
    {links.length > 0 && <nav className="gs-header__nav" aria-label={label} onClick={follow}><ul>{links.map((l) => <li key={l.label}>{l.links
      ? <Menu summary={<>{l.label}<Icon name="chevron-down" /></>} current={l.current || l.within || l.links.some((x) => x.current)}><ul>{[{ label: say.overview.replace('{name}', l.label), href: l.href, current: l.current }, ...l.links].map((x) => <li key={x.label}>{a(x)}</li>)}</ul></Menu>
      : a(l)}</li>)}</ul></nav>}
  </header>;
}
