import { Icon, type IconName } from './Icon.js';
export interface ViewSwitcherProps { label?: string; views: { label: string; href: string; icon?: IconName; current?: boolean }[] }
export function ViewSwitcher({ label = 'View as', views }: ViewSwitcherProps) {
  return <nav className="gs-views" aria-label={label}><p aria-hidden="true">{label}</p><ul>{views.map((v) => <li key={v.label}><a href={v.href} aria-current={v.current ? 'true' : undefined}>{v.icon && <Icon name={v.icon} />}{v.label}</a></li>)}</ul></nav>;
}
