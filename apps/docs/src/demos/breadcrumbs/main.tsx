import { Breadcrumbs } from '@gsds/react';

export default function Example() {
  return (
    <Breadcrumbs label="Breadcrumb example" items={[
      { label: 'Home', href: '/' },
      { label: 'Vehicles', href: '/vehicles/' },
      { label: 'Register a vehicle' },
    ]} />
  );
}
