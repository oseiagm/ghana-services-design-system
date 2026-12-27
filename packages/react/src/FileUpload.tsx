import type { ComponentProps } from 'react';
import { FieldText } from './FieldText.js';
import { cx, describe } from './util.js';
export interface FileUploadProps extends ComponentProps<'input'> { id: string; label: string; name?: string; hint?: string; error?: string; accept?: string; multiple?: boolean }
export function FileUpload({ id, label, name = id, hint, error, className, ...rest }: FileUploadProps) {
  return <div className={cx('gs-field', className)}>
    <label className="gs-label" htmlFor={id}>{label}</label>
    <FieldText id={id} hint={hint} error={error} />
    <input className="gs-file" id={id} name={name} type="file" aria-describedby={describe(id, { hint, error })} aria-invalid={error ? 'true' : undefined} {...rest} />
  </div>;
}
