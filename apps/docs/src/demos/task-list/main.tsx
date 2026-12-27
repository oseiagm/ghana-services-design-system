import { TaskList } from '@ghana-services/react';

export default function Example() {
  return (
    <TaskList tasks={[
      { label: 'Your details', href: '#details', status: 'Done' },
      { label: 'Where you will trade', href: '#where', status: 'In progress' },
      { label: 'Upload documents', href: '#documents', hint: 'You need your Ghana Card', status: 'Not started' },
      { label: 'Pay and send', status: 'Cannot start yet' },
    ]} />
  );
}
