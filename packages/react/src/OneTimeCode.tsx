import type { ComponentProps, CSSProperties } from 'react';
import { FieldText } from './FieldText.js';
import { cx, describe } from './util.js';
export interface OneTimeCodeProps extends ComponentProps<'input'> {
  id: string; label?: string; name?: string; hint?: string; error?: string;
  /** How many numbers are in the code. */
  digits?: number;
}
export function OneTimeCode({ id, label = 'Enter the code', name = id, hint, error, digits = 6, className, style, ...rest }: OneTimeCodeProps) {
  return <div className={cx('gs-field', className)}>
    <label className="gs-label" htmlFor={id}>{label}</label>
    <FieldText id={id} hint={hint} error={error} />
    <input className="gs-input gs-input--otp" id={id} name={name} type="text" inputMode="numeric" autoComplete="one-time-code" pattern={`[0-9 ]{${digits},}`} style={{ '--digits': digits, ...style } as CSSProperties} aria-describedby={describe(id, { hint, error })} aria-invalid={error ? 'true' : undefined} {...rest} />
  </div>;
}
