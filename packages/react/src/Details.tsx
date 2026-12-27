import type { ReactNode } from 'react';
export interface DetailsProps { summary: string; open?: boolean; children?: ReactNode }
export function Details({ summary, open, children }: DetailsProps) {
  return <details className="gs-details" open={open}><summary>{summary}</summary><div>{children}</div></details>;
}
