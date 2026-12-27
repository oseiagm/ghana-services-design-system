export interface ProgressProps {
  id: string; label: string;
  /** How much is done, from 0 to 100. Leave it out when you do not know. */
  value?: number;
}
export function Progress({ id, label, value }: ProgressProps) {
  return <div className="gs-progress">
    <label htmlFor={id}>{label}</label>
    <progress id={id} max="100" value={value}>{value !== undefined && `${value}%`}</progress>
    {value !== undefined && <span aria-hidden="true">{value}%</span>}
  </div>;
}
