import type { ReactNode } from 'react';
export interface SummaryListProps { rows: { label: string; value: ReactNode; change?: string; /** Finishes "Change…" for screen readers. */ changeLabel?: string }[] }
export function SummaryList({ rows }: SummaryListProps) {
  return <dl className="gs-summary-list">
    {rows.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd>{r.change && <dd><a href={r.change}>Change<span className="gs-visually-hidden"> {r.changeLabel ?? r.label.toLowerCase()}</span></a></dd>}</div>)}
  </dl>;
}
