import type { Level } from './util.js';
interface Event {
  title: string; href?: string; place: string; time: string;
  /** Like 2027-03-08. */
  date: string;
  /** Keeps the event in the list, and says that it is not happening. */
  cancelled?: boolean;
}
export interface EventListProps { items: Event[]; level?: Level }
const part = (date: string, options: Intl.DateTimeFormatOptions) => new Date(date).toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' });
export function EventList({ items, level = 3 }: EventListProps) {
  const Heading = `h${level}` as 'h3';
  return <ul className="gs-events">{items.map((e) => <li key={`${e.date} ${e.title}`} data-cancelled={e.cancelled}>
    <p className="gs-events__date" aria-hidden="true"><strong>{part(e.date, { day: 'numeric' })}</strong>{part(e.date, { month: 'short' })}</p>
    <div><Heading>{e.cancelled && 'Cancelled: '}{e.href ? <a href={e.href}>{e.title}</a> : e.title}</Heading><p><time dateTime={e.date}>{part(e.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</time>, {e.time}</p><p>{e.place}</p></div>
  </li>)}</ul>;
}
