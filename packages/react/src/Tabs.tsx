'use client';
import { useEffect, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { usePart, useReady } from './usePart.js';
export interface TabsProps {
  label: string;
  tabs: { id: string; label: string; content: ReactNode }[];
}
/** Without JavaScript, people see the links and every section. */
export function Tabs({ label, tabs }: TabsProps) {
  const box = usePart<HTMLDivElement>();
  const ready = useReady();
  const [chosen, setChosen] = useState(tabs[0]?.id);
  useEffect(() => { const wanted = tabs.find((t) => `#${t.id}` === location.hash); if (wanted) setChosen(wanted.id); }, []);
  // The chosen tab can go away when the page changes.
  const now = Math.max(tabs.findIndex((t) => t.id === chosen), 0);
  const press = (event: MouseEvent, id: string) => { event.preventDefault(); setChosen(id); };
  const keys = (event: KeyboardEvent, i: number) => {
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    const next = (to + tabs.length) % tabs.length;
    setChosen(tabs[next].id);
    box.current!.querySelector('.gs-tabs__list')!.querySelectorAll('a')[next].focus();
  };
  return <div className="gs-tabs" data-gs-tabs={label} data-ready={ready ? '' : undefined} ref={box}>
    <ul className="gs-tabs__list" {...(ready && { role: 'tablist', 'aria-label': label })}>{tabs.map((t, i) => <li key={t.id} role={ready ? 'presentation' : undefined}>
      <a href={`#${t.id}`} {...(ready && { id: `${t.id}-tab`, role: 'tab', 'aria-controls': t.id, 'aria-selected': i === now, tabIndex: i === now ? 0 : -1, onClick: (event: MouseEvent) => press(event, t.id), onKeyDown: (event: KeyboardEvent) => keys(event, i) })}>{t.label}</a>
    </li>)}</ul>
    {tabs.map((t, i) => <div key={t.id} className="gs-tabs__panel" id={t.id} {...(ready && { role: 'tabpanel', 'aria-labelledby': `${t.id}-tab`, tabIndex: 0, hidden: i !== now })}>{t.content}</div>)}
  </div>;
}
