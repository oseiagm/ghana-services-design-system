'use client';
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { matches, matchesText, plain } from '@ghana-services/core/shared';
import { FieldText } from './FieldText.js';
import type { SelectProps } from './Select.js';
import { usePart, useReady, useReset } from './usePart.js';
import { cx, describe } from './util.js';
type Choice = { value: string; label: string };
export interface AutocompleteProps extends SelectProps {}
/** A list people can type in. The select stays, hidden. It is what the form sends, and what onChange and ref are about. */
export function Autocomplete({ id, label, options, name = id, hint, error, placeholder = 'Choose one', className, required, ...rest }: AutocompleteProps) {
  const box = usePart<HTMLDivElement>();
  const ready = useReady();
  const items: Choice[] = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
  const labelOf = (value?: string) => items.find((o) => o.value && o.value === value)?.label ?? '';
  const select = () => box.current!.querySelector('select')!;
  const [text, setText] = useState(() => labelOf(rest.value ?? rest.defaultValue));
  const [shown, setShown] = useState<Choice[] | null>(null);
  const [active, setActive] = useState(-1);
  const [spoken, setSpoken] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const sent = useRef(rest.value);
  const listed = shown?.length ? shown : null;

  // Browsers can put an earlier answer back before React starts, and forms can be reset.
  const read = () => { const now = labelOf(select().value); if (now || !select().value) setText(now); };
  useEffect(() => { read(); return () => clearTimeout(timer.current); }, []);
  useReset(box, () => { sent.current = select().value; read(); close(); });
  // When the page sets a new value, show it. When the value only follows what people typed, leave the box alone. A layout effect, so the old words never show.
  useLayoutEffect(() => { if (rest.value !== undefined && rest.value !== sent.current) { sent.current = rest.value; setText(labelOf(rest.value)); } }, [rest.value]);
  useEffect(() => { if (active >= 0) document.getElementById(`${id}-option-${active}`)?.scrollIntoView({ block: 'nearest' }); }, [active, id]);

  const close = () => { setShown(null); setActive(-1); };
  const send = (value: string) => {
    if (select().value === value) return;
    sent.current = value;
    select().value = value;
    select().dispatchEvent(new Event('change', { bubbles: true }));
  };
  const choose = (o: Choice) => { setText(o.label); send(o.value); close(); };
  const open = (typed: string) => {
    const found = matches(items.filter((o) => o.value), typed);
    setShown(found);
    setActive(-1);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSpoken(matchesText(found.length)), 700);
    return found;
  };
  const keys = (event: KeyboardEvent) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const list = listed ?? open(select().value ? '' : text);
      if (!list.length) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive(!listed || active < 0 ? (step > 0 ? 0 : list.length - 1) : (active + step + list.length) % list.length);
    } else if (event.key === 'Enter' && listed && active >= 0) { event.preventDefault(); choose(listed[active]); }
    else if (event.key === 'Escape' && listed) { event.preventDefault(); event.stopPropagation(); close(); }
  };
  const leaveBox = () => {
    const exact = items.find((o) => o.value && plain(o.label) === plain(text));
    if (exact && select().value !== exact.value) choose(exact); else close();
  };

  const about = { 'aria-describedby': describe(id, { hint, error }), 'aria-invalid': error ? 'true' as const : undefined };
  return <div className={cx('gs-autocomplete', className)} data-gs-autocomplete="" ref={box}>
    <div className="gs-field">
      <label className="gs-label" htmlFor={id}>{label}</label>
      <FieldText id={id} hint={hint} error={error} />
      <div className="gs-select" hidden={ready} style={ready ? { display: 'none' } : undefined}>
        <select className="gs-input" name={name} {...about} {...rest} id={ready ? `${id}-select` : id} required={ready ? undefined : required}>
          <option value="">{placeholder}</option>
          {items.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
      {ready && <div className="gs-combo">
        <input className="gs-input" type="text" id={id} role="combobox" autoComplete="off" spellCheck={false} aria-autocomplete="list" aria-expanded={!!listed} aria-controls={`${id}-list`} aria-activedescendant={listed && active >= 0 ? `${id}-option-${active}` : undefined} {...about} required={required} disabled={rest.disabled}
          value={text} onChange={(event) => { setText(event.target.value); send(''); open(event.target.value); }} onClick={() => { if (!listed) open(select().value ? '' : text); }} onKeyDown={keys} onBlur={leaveBox} />
        {/* Keeps focus in the box while the mouse presses a choice. */}
        <ul id={`${id}-list`} role="listbox" aria-label={label} hidden={!listed} onMouseDown={(event) => event.preventDefault()}>
          {listed?.map((o, i) => <li key={o.value} id={`${id}-option-${i}`} role="option" aria-selected={i === active} data-active={i === active ? '' : undefined} onClick={() => choose(o)}>{o.label}</li>)}
        </ul>
        <p className="gs-visually-hidden" role="status">{spoken}</p>
      </div>}
    </div>
  </div>;
}
