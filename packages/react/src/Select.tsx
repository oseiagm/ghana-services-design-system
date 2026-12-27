import type { ComponentProps } from 'react';
import { FieldText } from './FieldText.js';
import { cx, describe } from './util.js';
export interface SelectProps extends ComponentProps<'select'> {
  id: string; label: string; options: (string | { value: string; label: string })[]; name?: string; hint?: string; error?: string; value?: string; defaultValue?: string;
  /** The first, empty choice. */
  placeholder?: string;
}
export function Select({ id, label, options, name = id, hint, error, placeholder = 'Choose one', className, ...rest }: SelectProps) {
  return <div className={cx('gs-field', className)}>
    <label className="gs-label" htmlFor={id}>{label}</label>
    <FieldText id={id} hint={hint} error={error} />
    <div className="gs-select">
      <select className="gs-input" id={id} name={name} aria-describedby={describe(id, { hint, error })} aria-invalid={error ? 'true' : undefined} {...rest}>
        <option value="">{placeholder}</option>
        {options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o)).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  </div>;
}
