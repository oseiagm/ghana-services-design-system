import { SideNavigation } from '@ghana-services/react';

export default function Example() {
  return (
    <SideNavigation label="Permits" items={[
      { label: 'Who needs a permit', href: '#who' },
      { label: 'Fees', href: '#fees', current: true },
      { label: 'How to renew', href: '#renew' },
    ]} />
  );
}
