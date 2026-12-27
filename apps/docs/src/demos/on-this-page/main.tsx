import { OnThisPage } from '@ghana-services/react';

export default function Example() {
  return (
    <OnThisPage title="In this guide" links={[
      { id: 'who', label: 'Who can apply' },
      { id: 'cost', label: 'What it costs' },
      { id: 'apply', label: 'How to apply' },
    ]} />
  );
}
