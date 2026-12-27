import type { ComponentProps } from 'react';
import { FieldText } from './FieldText.js';
import { cx, describe } from './util.js';
export interface TextInputProps extends Omit<ComponentProps<'input'>, 'width' | 'prefix'> {
  id: string; label: string; name?: string; hint?: string; error?: string; type?: string;
  /** Match the box to the length of the answer. */
  width?: 'short' | 'medium' | 'full';
  /** Text shown before the box, such as GH₵. Say it in the label too. */
  prefix?: string;
  /** For card and reference numbers: makes similar characters easier to tell apart. */
  code?: boolean;
}
export function TextInput({ id, label, name = id, hint, error, type = 'text', width = 'full', prefix, code, className, ...rest }: TextInputProps) {
  const input = <input className={cx('gs-input', width !== 'full' && `gs-input--${width}`, code && 'gs-input--code')} id={id} name={name} type={type} aria-describedby={describe(id, { hint, error })} aria-invalid={error ? 'true' : undefined} {...rest} />;
  return <div className={cx('gs-field', className)}>
    <label className="gs-label" htmlFor={id}>{label}</label>
    <FieldText id={id} hint={hint} error={error} />
    {prefix ? <div className="gs-affix"><span aria-hidden="true">{prefix}</span>{input}</div> : input}
  </div>;
}
