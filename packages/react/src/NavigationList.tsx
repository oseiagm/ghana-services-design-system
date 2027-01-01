import { Icon, type IconName } from './Icon.js';
export interface NavigationListProps {
  items: {
    title: string; href: string; text?: string; icon?: IconName;
    /** An amount at the end of the row, such as a price. */
    value?: string;
    /** What the amount depends on. */
    valueText?: string;
  }[];
}
export function NavigationList({ items }: NavigationListProps) {
  return <ul className="gs-nav-list">{items.map((n) => <li key={n.href}>{n.icon && <Icon name={n.icon} />}<div><a href={n.href}>{n.title}</a>{n.text && <p>{n.text}</p>}{n.value && <p className="gs-nav-list__value"><strong>{n.value}</strong>{n.valueText && <> <span>{n.valueText}</span></>}</p>}</div><Icon name="chevron-right" /></li>)}</ul>;
}
