export interface KeyFiguresProps { figures: { value: string; label: string; note?: string }[] }
export function KeyFigures({ figures }: KeyFiguresProps) {
  return <ul className="gs-figures">{figures.map((f) => <li key={f.label}><strong>{f.value}</strong> <span>{f.label}</span>{f.note && <small>{f.note}</small>}</li>)}</ul>;
}
