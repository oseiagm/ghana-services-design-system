import type { ReactNode } from 'react';
import { Icon } from './Icon.js';
import { cx, type Level } from './util.js';
export interface NoticeProps {
  kind?: 'info' | 'success' | 'warning' | 'danger'; title?: string; level?: Level;
  /** Set only when the notice appears without a page load, so screen readers announce it. */
  live?: boolean;
  children?: ReactNode;
}
const pictures = { info: 'info', success: 'check', warning: 'alert', danger: 'alert' } as const;
export function Notice({ kind = 'info', title, level = 2, live, children }: NoticeProps) {
  const Heading = `h${level}` as 'h2';
  return <div className={cx('gs-notice', kind !== 'info' && `gs-notice--${kind}`)} role={live ? (kind === 'danger' ? 'alert' : 'status') : undefined}>
    <Icon name={pictures[kind]} />
    <div className="gs-notice__body">{title && <Heading>{title}</Heading>}{children}</div>
  </div>;
}
