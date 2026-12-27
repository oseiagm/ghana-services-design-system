'use client';
import { useEffect, useState, type ComponentProps } from 'react';
import { countText } from '@ghana-services/core/shared';
import { FieldText } from './FieldText.js';
import { usePart, useReady, useReset } from './usePart.js';
import { describe } from './util.js';
export interface TextareaProps extends ComponentProps<'textarea'> {
  id: string; label: string; name?: string; hint?: string; error?: string; value?: string; defaultValue?: string; rows?: number;
  /** Shows how many characters are left. It never stops people typing. */
  maxCharacters?: number;
}
export function Textarea({ id, label, name = id, hint, error, rows = 5, maxCharacters, className, onInput, ...rest }: TextareaProps) {
  const box = usePart<HTMLDivElement>();
  const ready = useReady();
  const [typed, setTyped] = useState((rest.value ?? rest.defaultValue ?? '').length);
  const [spoken, setSpoken] = useState('');
  const read = () => setTyped(box.current?.querySelector('textarea')?.value.length ?? 0);
  // Browsers can put an earlier answer back before React starts.
  useEffect(read, []);
  useReset(box, read);
  const text = maxCharacters ? countText(maxCharacters - (rest.value?.length ?? typed)) : '';
  // Screen readers hear the count after a pause, not on every key, and not before people type.
  const [touched, setTouched] = useState(false);
  useEffect(() => { if (!touched) return; const timer = setTimeout(() => setSpoken(text), 1000); return () => clearTimeout(timer); }, [text, touched]);
  return <div className={className ? `gs-field ${className}` : 'gs-field'} data-gs-count={maxCharacters} ref={box}>
    <label className="gs-label" htmlFor={id}>{label}</label>
    <FieldText id={id} hint={hint} error={error} />
    <textarea className="gs-input" id={id} name={name} rows={rows} aria-describedby={describe(id, { hint, error, count: maxCharacters })} aria-invalid={error ? 'true' : undefined} onInput={(event) => { setTouched(true); setTyped(event.currentTarget.value.length); onInput?.(event); }} {...rest} />
    {maxCharacters && <p className="gs-count" id={`${id}-count`} data-gs-count-text="" data-over={ready && text.endsWith('too many') ? '' : undefined}>{ready ? text : `You can enter up to ${maxCharacters.toLocaleString('en-GB')} characters`}</p>}
    {maxCharacters && ready && <p className="gs-visually-hidden" role="status">{spoken}</p>}
  </div>;
}
