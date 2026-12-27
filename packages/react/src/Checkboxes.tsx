import { FieldText } from './FieldText.js';
import { choice, ticked } from './choices.js';
import { cx, describe } from './util.js';
interface Choice { value: string; label: string; hint?: string }
export interface CheckboxesProps {
  id: string; legend: string; options: Choice[]; name?: string; hint?: string; error?: string;
  /** The ticked values, when your page holds the answer. Use it with onChange. */
  value?: string[];
  /** The values ticked at the start. */
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  /** Use when this is the only question on the page. The question becomes the page heading. */
  pageHeading?: boolean;
}
export function Checkboxes({ id, legend, options, name = id, hint, error, value, defaultValue, onChange, pageHeading }: CheckboxesProps) {
  return <fieldset className="gs-fieldset" aria-describedby={describe(id, { hint, error })}>
    <legend className={cx('gs-legend', pageHeading && 'gs-legend--page')}>{pageHeading ? <h1>{legend}</h1> : legend}</legend>
    <FieldText id={id} hint={hint} error={error} />
    <div className="gs-choices">
      {options.map((o, i) => {
        const own = i ? `${id}-${i + 1}` : id;
        return <div className="gs-choice" key={o.value}><input type="checkbox" id={own} name={name} value={o.value} {...choice(o.value, value, defaultValue)} onChange={onChange && ((event) => onChange(ticked(event)))} aria-describedby={o.hint ? `${own}-hint` : undefined} /><label htmlFor={own}>{o.label}</label>{o.hint && <p className="gs-hint" id={`${own}-hint`}>{o.hint}</p>}</div>;
      })}
    </div>
  </fieldset>;
}
