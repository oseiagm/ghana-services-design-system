import { Icon } from './Icon.js';
export interface PaginationProps {
  page: number; pages: number; label?: string;
  /** Builds the address of a page from its number. */
  href: (page: number) => string;
}
export function Pagination({ page, pages, href, label = 'Pages' }: PaginationProps) {
  // First, last, current and its neighbours. A gap stands for the rest.
  const shown = Array.from({ length: pages }, (_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 1);
  const list = shown.flatMap((n, i) => (i && n - shown[i - 1] > 1 ? [null, n] : [n]));
  return <nav className="gs-pagination" aria-label={label}>
    <ul>
      {page > 1 && <li><a href={href(page - 1)} rel="prev"><Icon name="arrow-left" />Previous<span className="gs-visually-hidden"> page</span></a></li>}
      {list.map((n, i) => (n === null ? <li key={`gap-${i}`}><span aria-hidden="true">…</span></li> : <li key={n}><a href={href(n)} aria-current={n === page ? 'page' : undefined}><span className="gs-visually-hidden">Page </span>{n}</a></li>))}
      {page < pages && <li><a href={href(page + 1)} rel="next">Next<span className="gs-visually-hidden"> page</span><Icon name="arrow-right" /></a></li>}
    </ul>
  </nav>;
}
