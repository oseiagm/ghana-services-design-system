import { AccountMenu } from '@ghana-services/react';

export default function Example() {
  return (
    <AccountMenu name="Ama Example" signOut="#sign-out" links={[
      { label: 'My applications', href: '#applications' },
      { label: 'Messages', href: '#messages' },
      { label: 'My details', href: '#details' },
    ]} />
  );
}
