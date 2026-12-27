import type { ChangeEvent } from 'react';
import { FieldText } from './FieldText.js';
import { describe } from './util.js';
const parts = ['day', 'month', 'year'] as const;
export interface DateInputProps {
  id: string; legend: string; hint?: string; error?: string;
  /** Which boxes are wrong. Leave out to mark all three. */
  errorIn?: ('day' | 'month' | 'year')[];
  /** What is in the boxes, when your page holds the answer. Use it with onChange. */
  value?: { day?: string; month?: string; year?: string };
  /** What is in the boxes at the start. */
  defaultValue?: { day?: string; month?: string; year?: string };
  onChange?: (value: { day: string; month: string; year: string }) => void;
  /** Set for a date of birth, so browsers can fill it in. */
  birthday?: boolean;
}
export function DateInput({ id, legend, hint, error, errorIn = ['day', 'month', 'year'], value, defaultValue, onChange, birthday }: DateInputProps) {
  const read = (event: ChangeEvent<HTMLInputElement>) => {
    const [day, month, year] = [...event.currentTarget.closest('fieldset')!.querySelectorAll('input')].map((i) => i.value);
    onChange?.({ day, month, year });
  };
  return <fieldset className="gs-fieldset" aria-describedby={describe(id, { hint, error })}>
    <legend className="gs-legend">{legend}</legend>
    <FieldText id={id} hint={hint} error={error} />
    <div className="gs-date">
      {parts.map((p) => (
        <div key={p}><label className="gs-label" htmlFor={`${id}-${p}`}>{p[0].toUpperCase() + p.slice(1)}</label><input className="gs-input" id={`${id}-${p}`} name={`${id}-${p}`} type="text" inputMode="numeric" {...(value ? { value: value[p] ?? '' } : { defaultValue: defaultValue?.[p] })} onChange={onChange && read} autoComplete={birthday ? `bday-${p}` : undefined} aria-invalid={error && errorIn.includes(p) ? 'true' : undefined} /></div>
      ))}
    </div>
  </fieldset>;
}
