interface Event { title: string; date?: string; text?: string; /** done: it happened. now: it is happening. next: still to come. */ state: 'done' | 'now' | 'next' }
export interface TimelineProps { label: string; events: Event[] }
const words = { done: 'Done', now: 'Now', next: 'Still to come' };
export function Timeline({ label, events }: TimelineProps) {
  return <ol className="gs-timeline" aria-label={label}>{events.map((e) => <li key={e.title} data-state={e.state} aria-current={e.state === 'now' ? 'step' : undefined}><p><strong>{e.title}</strong><span className="gs-visually-hidden">. {words[e.state]}</span></p>{e.date && <p className="gs-hint">{e.date}</p>}{e.text && <p>{e.text}</p>}</li>)}</ol>;
}
