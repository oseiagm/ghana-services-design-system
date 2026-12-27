import type { ReactNode } from 'react';
import { cx } from './util.js';
export interface TagProps { kind?: 'neutral' | 'info' | 'success' | 'warning' | 'danger'; children?: ReactNode }
export function Tag({ kind = 'neutral', children }: TagProps) {
  return <strong className={cx('gs-tag', kind !== 'neutral' && `gs-tag--${kind}`)}>{children}</strong>;
}
