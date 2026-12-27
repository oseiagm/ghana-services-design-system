import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon.js';
import type { Level } from './util.js';
export interface TileProps { title: string; href: string; icon?: IconName; level?: Level; children?: ReactNode }
export function Tile({ title, href, icon, level = 3, children }: TileProps) {
  const H = `h${level}` as 'h3';
  return <div className="gs-tile">{icon && <Icon name={icon} />}<div><H><a href={href}>{title}</a></H>{children}</div></div>;
}
