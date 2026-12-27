'use client';
import { useEffect, useState, type ComponentProps } from 'react';
import { Button } from './Button.js';
import { FieldText } from './FieldText.js';
import { Icon } from './Icon.js';
import { usePart, useReady, useReset } from './usePart.js';
import { cx, describe } from './util.js';
export interface PasswordInputProps extends Omit<ComponentProps<'input'>, 'type'> {
  id: string; label?: string; name?: string; hint?: string; error?: string;
  /** The fewest characters a new password can have. Shows a line that ticks itself off. */
  minLength?: number;
  /** Use "new-password" when people make a new one, so their phone can suggest it. */
  autoComplete?: 'current-password' | 'new-password';
}
export function PasswordInput({ id, label = 'Password', name = id, hint, error, autoComplete = 'current-password', minLength, className, onInput, ...rest }: PasswordInputProps) {
  const box = usePart<HTMLDivElement>();
  const ready = useReady();
  const [open, setOpen] = useState(false);
  const [met, setMet] = useState(false);
  const [spoken, setSpoken] = useState('');
  const check = (value: string, say: boolean) => {
    if (!minLength) return;
    const now = value.length >= minLength;
    if (say && now !== met) setSpoken(now ? 'Your password is long enough' : 'Your password is too short');
    setMet(now);
  };
  const input = () => box.current!.querySelector('input')!;
  // Hide it again before the form is sent.
  useEffect(() => {
    const hide = (event: Event) => { if (event.target === input().form) setOpen(false); };
    document.addEventListener('submit', hide, true);
    return () => document.removeEventListener('submit', hide, true);
  }, []);
  useEffect(() => { check(input().value, false); }, [rest.value, minLength]);
  useReset(box, () => { check(input().value, false); setOpen(false); });
  const press = () => { setOpen(!open); setSpoken(`Your password is ${open ? 'hidden' : 'showing'}`); };
  return <div className={cx('gs-field', className)}>
    <label className="gs-label" htmlFor={id}>{label}</label>
    <FieldText id={id} hint={hint} error={error} />
    <div className="gs-password" data-gs-password="" ref={box}>
      <input className="gs-input" id={id} name={name} type={open ? 'text' : 'password'} autoComplete={autoComplete} autoCapitalize="none" spellCheck={false} minLength={minLength} aria-describedby={describe(id, { hint, error, rule: minLength })} aria-invalid={error ? 'true' : undefined} onInput={(event) => { check(event.currentTarget.value, true); onInput?.(event); }} {...rest} />
      <Button variant="secondary" aria-controls={id} aria-label={`${open ? 'Hide' : 'Show'} password`} hidden={!ready} onClick={press}>{open ? 'Hide' : 'Show'}</Button>
      {ready && <span className="gs-visually-hidden" role="status">{spoken}</span>}
    </div>
    {minLength && <p className="gs-rule" id={`${id}-rule`} data-met={met ? '' : undefined}><Icon name="check" />At least {minLength} characters</p>}
  </div>;
}
