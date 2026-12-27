import { Icon } from './Icon.js';
import { choice, ticked } from './choices.js';
export interface FiltersProps {
  id: string; legend: string; name?: string; options: { value: string; label: string }[];
  /** The chosen filters, when your page holds them. Use it with onChange. */
  value?: string[];
  /** The filters chosen at the start. */
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
}
export function Filters({ id, legend, name = id, options, value, defaultValue, onChange }: FiltersProps) {
  return <fieldset className="gs-fieldset gs-filters">
    <legend className="gs-legend">{legend}</legend>
    <div className="gs-chips">{options.map((o, i) => <label className="gs-chip" key={o.value}><input type="checkbox" id={i ? `${id}-${i + 1}` : id} name={name} value={o.value} {...choice(o.value, value, defaultValue)} onChange={onChange && ((event) => onChange(ticked(event)))} /><Icon name="check" />{o.label}</label>)}</div>
  </fieldset>;
}
