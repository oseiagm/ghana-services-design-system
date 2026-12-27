import type { ReactNode } from 'react';
export interface SkipLinkProps { href?: string; children?: ReactNode }
export function SkipLink({ href = '#main', children = 'Skip to main content' }: SkipLinkProps) {
  return <a className="gs-skip-link" href={href}>{children}</a>;
}
