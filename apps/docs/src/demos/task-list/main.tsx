import { TaskList } from '@gsds/react';

export default function Example() {
  return (
    <TaskList tasks={[
      { label: 'Your details', href: '#details', status: 'Done' },
      { label: 'Where you will do business', href: '#where', status: 'In progress' },
      { label: 'Upload documents', href: '#documents', hint: 'You need your Ghana Card', status: 'Not started' },
      { label: 'Pay and send', status: 'Cannot start yet' },
    ]} />
  );
}
