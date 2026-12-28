import { ViewSwitcher } from '@gsds/react';

export default function Example() {
  return (
    <ViewSwitcher views={[
      { label: 'List', href: '#list', icon: 'list', current: true },
      { label: 'Cards', href: '#cards', icon: 'grid' },
    ]} />
  );
}
