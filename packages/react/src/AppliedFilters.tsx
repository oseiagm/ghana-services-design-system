import { Icon } from './Icon.js';
export interface AppliedFiltersProps {
  /** Each link opens the same list without that filter. */
  filters: { label: string; href: string }[];
  clearHref?: string;
}
export function AppliedFilters({ filters, clearHref }: AppliedFiltersProps) {
  return <div className="gs-applied"><p>Showing only</p>
    <ul className="gs-chips">{filters.map((f) => <li key={f.label}><a className="gs-chip" href={f.href}><span className="gs-visually-hidden">Remove filter: </span>{f.label}<Icon name="close" /></a></li>)}</ul>
    {clearHref && <a href={clearHref}>Clear all filters</a>}
  </div>;
}
