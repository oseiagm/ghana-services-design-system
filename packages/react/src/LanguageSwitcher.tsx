'use client';
import { Icon } from './Icon.js';
import { Menu } from './Menu.js';
export interface LanguageSwitcherProps {
  label?: string;
  /** Puts the languages in a list that opens. Use it for three or more, or in a narrow place such as the top of a header. */
  menu?: boolean;
  /** code is the language tag, such as en, tw, ee, gaa or dag. name is what speakers call it. */
  languages: { code: string; name: string; href: string; current?: boolean }[];
}
export function LanguageSwitcher({ languages, label = 'Language', menu }: LanguageSwitcherProps) {
  const now = languages.find((l) => l.current);
  return <nav className={menu ? 'gs-languages gs-languages--menu' : 'gs-languages'} aria-label={label}>
    {menu
      ? <Menu summary={<><Icon name="globe" /><span className="gs-visually-hidden">{label} </span>{now ? <span lang={now.code}>{now.name}</span> : label}<Icon name="chevron-down" /></>}><ul>{languages.map((l) => <li key={l.code}><a href={l.href} lang={l.code} hrefLang={l.code} aria-current={l.current ? 'true' : undefined}>{l.name}{l.current && <Icon name="check" />}</a></li>)}</ul></Menu>
      : <ul>{languages.map((l) => <li key={l.code}><a href={l.href} lang={l.code} hrefLang={l.code} aria-current={l.current ? 'true' : undefined}>{l.name}</a></li>)}</ul>}
  </nav>;
}
