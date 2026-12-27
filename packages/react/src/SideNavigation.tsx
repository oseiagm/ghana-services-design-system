import { Fragment } from 'react';
interface Item { label: string; href: string; current?: boolean }
export interface SideNavigationProps { label: string; items?: Item[]; groups?: { title: string; items: Item[] }[] }
export function SideNavigation({ label, items, groups = [{ title: '', items: items ?? [] }] }: SideNavigationProps) {
  return <nav className="gs-side-nav" aria-label={label}>
    {groups.map((g) => <Fragment key={g.title}>{g.title && <h2>{g.title}</h2>}<ul>{g.items.map((i) => <li key={i.label}><a href={i.href} aria-current={i.current ? 'page' : undefined}>{i.label}</a></li>)}</ul></Fragment>)}
  </nav>;
}
