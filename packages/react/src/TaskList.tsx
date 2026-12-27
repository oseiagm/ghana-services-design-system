import { Tag } from './Tag.js';
export interface TaskListProps { tasks: { label: string; href?: string; hint?: string; status: 'Done' | 'In progress' | 'Not started' | 'Cannot start yet' | 'There is a problem' }[] }
const kinds = { Done: 'success', 'In progress': 'info', 'Not started': 'neutral', 'Cannot start yet': 'neutral', 'There is a problem': 'danger' } as const;
export function TaskList({ tasks }: TaskListProps) {
  return <ul className="gs-task-list">
    {tasks.map((t) => <li key={t.label}><div>{t.href ? <a href={t.href}>{t.label}</a> : t.label}{t.hint && <p className="gs-hint">{t.hint}</p>}</div><Tag kind={kinds[t.status]}>{t.status}</Tag></li>)}
  </ul>;
}
