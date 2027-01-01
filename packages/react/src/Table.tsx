import type { ReactNode } from 'react';
export interface TableProps {
  id: string; caption: string;
  /** Set number on columns of figures, so they line up on the right. */
  columns: { label: string; number?: boolean }[];
  rows: ReactNode[][];
}
export function Table({ id, caption, columns, rows }: TableProps) {
  return <div className="gs-table-scroll" role="region" aria-labelledby={id} tabIndex={0}>
    <table className="gs-table">
      <caption id={id}>{caption}</caption>
      <thead><tr>{columns.map((c) => <th key={c.label} scope="col" data-number={c.number || undefined}>{c.label}</th>)}</tr></thead>
      <tbody>{rows.map((r, n) => <tr key={n}>{r.map((v, i) => (i ? <td key={i} data-number={columns[i].number || undefined}>{v}</td> : <th key={i} scope="row">{v}</th>))}</tr>)}</tbody>
    </table>
  </div>;
}
