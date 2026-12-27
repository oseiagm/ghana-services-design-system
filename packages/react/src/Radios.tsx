import { Fragment } from 'react';
import { FieldText } from './FieldText.js';
import { choice } from './choices.js';
import { cx, describe } from './util.js';
interface Choice { value: string; label: string; hint?: string; /** Puts the word "or" above this choice. */ or?: boolean }
export interface RadiosProps {
  id: string; legend: string; options: Choice[]; name?: string; hint?: string; error?: string;
  /** The chosen value, when your page holds the answer. Use it with onChange. An empty string means no choice yet. */
  value?: string;
  /** The value chosen at the start. */
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Puts each choice in a box. Good for 2 to 4 choices that need explaining. */
  boxed?: boolean;
  /** Use when this is the only question on the page. The question becomes the page heading. */
  pageHeading?: boolean;
}
export function Radios({ id, legend, options, name = id, hint, error, value, defaultValue, onChange, pageHeading, boxed }: RadiosProps) {
  const chosen = value === undefined ? undefined : [value];
  const start = defaultValue === undefined ? undefined : [defaultValue];
  return <fieldset className="gs-fieldset" aria-describedby={describe(id, { hint, error })}>
    <legend className={cx('gs-legend', pageHeading && 'gs-legend--page')}>{pageHeading ? <h1>{legend}</h1> : legend}</legend>
    <FieldText id={id} hint={hint} error={error} />
    <div className={cx('gs-choices', boxed && 'gs-choices--boxed')}>
      {options.map((o, i) => {
        const own = i ? `${id}-${i + 1}` : id;
        return <Fragment key={o.value}>{o.or && <p className="gs-or">or</p>}<div className="gs-choice"><input type="radio" id={own} name={name} value={o.value} {...choice(o.value, chosen, start)} onChange={onChange && (() => onChange(o.value))} aria-describedby={o.hint ? `${own}-hint` : undefined} /><label htmlFor={own}>{o.label}</label>{o.hint && <p className="gs-hint" id={`${own}-hint`}>{o.hint}</p>}</div></Fragment>;
      })}
    </div>
  </fieldset>;
}
