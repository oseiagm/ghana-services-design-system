import { icons, turns } from '@gsds/core/icons';
import { cx } from './util.js';
export type IconName = keyof typeof icons;
export interface IconProps { name: IconName; label?: string; className?: string }
export function Icon({ name, label, className }: IconProps) {
  return <svg className={cx('gs-icon', turns.includes(name) && 'gs-icon--turns', className)} viewBox="0 0 24 24" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'}><path d={icons[name]}></path></svg>;
}
