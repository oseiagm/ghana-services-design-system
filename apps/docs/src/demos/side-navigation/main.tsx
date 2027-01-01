import { SideNavigation } from '@gsds/react';

export default function Example() {
  return (
    <SideNavigation label="Drivers" items={[
      { label: "Get a learner's licence", href: '#learner' },
      { label: "Renew your driver's licence", href: '#renew', current: true },
      { label: 'Replace a lost licence', href: '#lost' },
    ]} />
  );
}
