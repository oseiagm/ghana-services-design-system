import type { ComponentProps } from 'react';
import { Icon } from './Icon.js';
import { cx } from './util.js';
export interface BackLinkProps extends ComponentProps<'a'> { href: string }
export function BackLink({ children = 'Back', className, ...rest }: BackLinkProps) {
  return <a className={cx('gs-back-link', className)} {...rest}><Icon name="arrow-left" />{children}</a>;
}
