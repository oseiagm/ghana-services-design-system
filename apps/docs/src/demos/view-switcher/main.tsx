import { ViewSwitcher } from '@ghana-services/react';

export default function Example() {
  return (
    <ViewSwitcher views={[
      { label: 'List', href: '#list', icon: 'list', current: true },
      { label: 'Cards', href: '#cards', icon: 'grid' },
    ]} />
  );
}
