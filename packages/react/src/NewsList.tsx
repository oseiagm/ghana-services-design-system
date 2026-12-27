import type { Level } from './util.js';
interface Story { title: string; href: string; /** Like 2027-03-08. */ date: string; kind?: string; text?: string }
export interface NewsListProps { items: Story[]; level?: Level }
const say = (date: string) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export function NewsList({ items, level = 3 }: NewsListProps) {
  const Heading = `h${level}` as 'h3';
  return <ul className="gs-news-list">{items.map((n) => <li key={n.title}><Heading><a href={n.href}>{n.title}</a></Heading><p className="gs-news-list__about">{n.kind && <span>{n.kind}</span>}<time dateTime={n.date}>{say(n.date)}</time></p>{n.text && <p>{n.text}</p>}</li>)}</ul>;
}
