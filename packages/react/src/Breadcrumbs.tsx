export interface BreadcrumbsProps { items: { label: string; href?: string }[]; label?: string }
export function Breadcrumbs({ items, label = 'Breadcrumb' }: BreadcrumbsProps) {
  return <nav className="gs-breadcrumbs" aria-label={label}>
    <ol>{items.map((i) => (i.href ? <li key={i.label}><a href={i.href}>{i.label}</a></li> : <li key={i.label} aria-current="page">{i.label}</li>))}</ol>
  </nav>;
}
